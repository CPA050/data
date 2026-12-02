import { enqueue } from './offline';
import { getUser, getToken } from './storage';
import { geoHeader } from './geo';
import { showGeoGate } from './geoGate';
import { parseAnswer } from './format';
import type { AiResult, Answer, Question, QuestionDraft, WrongItem } from './types';

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

let unauthorizedHandler: (() => void) | null = null;
export function onUnauthorized(fn: () => void): void {
  unauthorizedHandler = fn;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  headers.set('Accept', 'application/json');
  const geo = geoHeader();
  if (geo) headers.set('X-Geo', geo);

  let res: Response;
  try {
    res = await fetch(path, { ...init, headers });
  } catch {
    throw new ApiError(0, '网络连接失败，请检查网络后重试');
  }

  const contentType = res.headers.get('content-type') ?? '';
  let payload: unknown = null;
  if (contentType.includes('application/json')) {
    payload = await res.json().catch(() => null);
  } else {
    payload = await res.text().catch(() => '');
  }

  const body = (payload ?? {}) as Record<string, unknown>;
  if (res.status === 401) {
    unauthorizedHandler?.();
    throw new ApiError(401, typeof body.error === 'string' ? body.error : '登录已过期，请重新登录');
  }
  if (res.status === 403 && body.code === 'need_geo') {
    showGeoGate();
  }
  if (!res.ok || body.ok === false) {
    const message = typeof body.error === 'string' && body.error ? body.error : `请求失败（HTTP ${res.status}）`;
    throw new ApiError(res.status, message);
  }
  return payload as T;
}

const get = <T>(path: string): Promise<T> => request<T>(path);
const post = <T>(path: string, body: unknown): Promise<T> =>
  request<T>(path, { method: 'POST', body: JSON.stringify(body) });

/**
 * 流式解析：POST /api/ai { stream: true }，逐段回调 onDelta。
 * 返回完整文本；服务端不支持流式（返回 JSON）时自动降级为一次性结果。
 */
async function streamAi(
  body: Record<string, unknown>,
  onDelta: (text: string) => void,
  signal?: AbortSignal,
): Promise<{ text: string; cached: boolean; provider?: string }> {
  const headers = new Headers({ 'Content-Type': 'application/json' });
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const geo2 = geoHeader();
  if (geo2) headers.set('X-Geo', geo2);

  const res = await fetch('/api/ai', {
    method: 'POST',
    headers,
    body: JSON.stringify({ ...body, stream: true }),
    signal,
  });

  if (!res.ok || !res.body) {
    // 降级：错误体或普通 JSON 一次返回
    const payload = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.status === 401) {
      unauthorizedHandler?.();
      throw new ApiError(401, '登录已过期，请重新登录');
    }
    if (typeof payload.result === 'string') {
      onDelta(payload.result as string);
      return {
        text: payload.result as string,
        cached: false,
        provider: typeof payload.provider === 'string' ? payload.provider : undefined,
      };
    }
    throw new ApiError(res.status, typeof payload.error === 'string' ? payload.error : 'AI 解析失败');
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let text = '';
  let cached = false;
  let provider: string | undefined;

  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const frames = buffer.split('\n\n');
    buffer = frames.pop() ?? '';
    for (const frame of frames) {
      const line = frame.split('\n').find((l) => l.startsWith('data:'));
      if (!line) continue;
      let event: Record<string, unknown>;
      try {
        event = JSON.parse(line.slice(5).trim()) as Record<string, unknown>;
      } catch {
        continue;
      }
      if (typeof event.delta === 'string' && event.delta) {
        text += event.delta;
        onDelta(event.delta);
      }
      if (typeof event.error === 'string') throw new ApiError(502, event.error);
      if (event.done) {
        cached = event.cached === true;
        if (typeof event.provider === 'string') provider = event.provider;
      }
    }
  }

  return { text, cached, provider };
}

/* ---------- 数据归一化 ---------- */

function normalizeQuestion(raw: Record<string, unknown>): Question {
  return {
    id: Number(raw.id),
    q: String(raw.q ?? ''),
    opts: Array.isArray(raw.opts) ? (raw.opts as unknown[]).map(String) : [],
    a: parseAnswer(raw.a),
    chapter: String(raw.chapter ?? ''),
    subject: String(raw.subject ?? '默认题库'),
    created_at: typeof raw.created_at === 'string' ? raw.created_at : undefined,
  };
}

function normalizeWrong(raw: Record<string, unknown>): WrongItem {
  const base = normalizeQuestion(raw);
  return {
    ...base,
    answer: String(raw.answer ?? ''),
    user_choice: String(raw.user_choice ?? ''),
    user_choice_text: String(raw.user_choice_text ?? ''),
    wrong_count: Number(raw.wrong_count ?? 1),
    right_streak: Number(raw.right_streak ?? 0),
  };
}

/* ---------- 接口 ---------- */

/**
 * 写操作：断网（fetch 抛错，status=0）时进本地队列，联网后自动补传。
 * 返回形状与在线一致，调用方不必区分。
 */
async function mutate<T extends { ok?: boolean }>(path: string, body: unknown, label: string): Promise<T> {
  try {
    return await post<T>(path, body);
  } catch (error) {
    if (error instanceof ApiError && error.status === 0) {
      enqueue(path, body, label);
      return { ok: true, queued: true, offline: true } as unknown as T;
    }
    throw error;
  }
}

export const api = {
  auth: {
    check: (username: string) =>
      post<{ ok: boolean; hasPassword: boolean; allowRegister?: boolean }>('/api/auth', { action: 'check', username }),
    set: (username: string, password: string) =>
      post<{ ok: boolean; token: string; user: string }>('/api/auth', { action: 'set', username, password }),
    login: (username: string, password: string) =>
      post<{ ok: boolean; token: string; user: string }>('/api/auth', { action: 'login', username, password }),
    change: (oldPassword: string, newPassword: string) =>
      post<{ ok: boolean }>('/api/auth', {
        action: 'change',
        username: getUser(),
        oldPassword,
        newPassword,
      }),
  },

  questions: {
    async list(): Promise<Question[]> {
      const user = getUser();
      if (!user) return [];
      const data = await get<unknown>(`/api/questions?user_id=${encodeURIComponent(user)}`);
      const rows = Array.isArray(data) ? data : ((data as { questions?: unknown[] }).questions ?? []);
      return rows.map((row) => normalizeQuestion(row as Record<string, unknown>));
    },
    add: (questions: QuestionDraft[]) =>
      mutate<{ ok: boolean; added: number }>('/api/questions-add', { user_id: getUser(), questions }, `导入 ${questions.length} 道题`),
    update: (id: number, draft: QuestionDraft, opts?: { baseUpdatedAt?: string; force?: boolean }) =>
      mutate<{ ok: boolean; conflict?: boolean }>(
        '/api/questions-update',
        {
          id,
          user_id: getUser(),
          ...draft,
          ...(opts?.baseUpdatedAt ? { base_updated_at: opts.baseUpdatedAt } : {}),
          ...(opts?.force ? { force: true } : {}),
        },
        '保存题目',
      ),
    remove: (ids: number[]) =>
      mutate<{ ok: boolean; deleted: number }>('/api/questions-delete', { ids, user_id: getUser() }, `删除 ${ids.length} 道题`),
  },

  wrong: {
    async list(): Promise<WrongItem[]> {
      const user = getUser();
      if (!user) return [];
      const data = await get<unknown>(`/api/wrong?user_id=${encodeURIComponent(user)}`);
      const rows = Array.isArray(data) ? data : ((data as { questions?: unknown[] }).questions ?? []);
      return rows.map((row) => normalizeWrong(row as Record<string, unknown>));
    },
    add: (item: {
      q: string;
      opts: string[];
      a: Answer;
      chapter?: string;
      subject?: string;
      explain?: string;
      user_choice?: number[] | string;
    }) =>
      mutate<{ ok: boolean }>('/api/wrong-add', {
        user_id: getUser(),
        q: item.q,
        opts: item.opts,
        a: item.a,
        chapter: item.chapter ?? '',
        subject: item.subject ?? '默认题库',
        user_choice: item.user_choice ?? '',
      }, '记录错题'),
    remove: (ids: number[]) =>
      mutate<{ ok: boolean; deleted: number }>('/api/wrong-delete', { ids, user_id: getUser() }, '移除错题'),
    /** 答对一次：连对 3 次由服务端自动移出错题本 */
    streak: (q: string) =>
      mutate<{ ok: boolean; tracked?: boolean; removed?: boolean; right_streak?: number; need?: number }>(
        '/api/wrong-streak',
        { q, user_id: getUser() },
        '更新错题进度',
      ),
  },

  favorites: {
    async list(): Promise<Question[]> {
      const user = getUser();
      if (!user) return [];
      const data = await get<unknown>(`/api/favorites?user_id=${encodeURIComponent(user)}`);
      const rows = Array.isArray(data) ? data : ((data as { questions?: unknown[] }).questions ?? []);
      return rows.map((row) => normalizeQuestion(row as Record<string, unknown>));
    },
    add: (questionId: number) =>
      mutate<{ ok: boolean }>('/api/favorites-add', { user_id: getUser(), question_id: questionId }, '收藏题目'),
    remove: (questionId: number) =>
      mutate<{ ok: boolean }>('/api/favorites-remove', { user_id: getUser(), question_id: questionId }, '取消收藏'),
  },

  ai: {
    explain: (prompt: string) => post<AiResult>('/api/ai', { action: 'explain', prompt }),
    grade: (prompt: string) => post<AiResult>('/api/ai', { action: 'grade', prompt }),
    extract: (payload: { prompt?: string; imageBase64?: string }) =>
      post<AiResult>('/api/ai', { action: 'extract', ...payload }),
    classify: (prompt: string) => post<AiResult>('/api/ai', { action: 'classify', prompt }),
    generate: (prompt: string) => post<AiResult>('/api/ai', { action: 'generate', prompt }),
    explainStream: (prompt: string, onDelta: (text: string) => void, signal?: AbortSignal) =>
      streamAi({ action: 'explain', prompt }, onDelta, signal),
  },
};
