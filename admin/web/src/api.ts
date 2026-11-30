// src/api.ts —— 极简管理接口客户端

export interface StatsResp {
  ok: boolean;
  me: string;
  logTableOk: boolean;
  totals: { users: number; questions: number; wrongs: number; favs: number; logs: number };
  today: { requests: number; users: number };
  days: { day: string; requests: number; users: number }[];
}

export interface AdminUser {
  username: string;
  createdAt: string;
  questions: number;
  wrongs: number;
  favs: number;
  lastSeen: string;
  actions: number;
  isAdmin: boolean;
  hasPassword: boolean;
}

export interface LogRow {
  id: number;
  username: string;
  method: string;
  path: string;
  action: string;
  status: number;
  duration: number;
  ip: string;
  country: string;
  ua: string;
  at: string;
}

export interface LogsResp {
  ok: boolean;
  needMigrate?: boolean;
  error?: string;
  total: number;
  page: number;
  size: number;
  pages: number;
  logs: LogRow[];
}

const TOKEN_KEY = 'datum:admin:token';

export function getToken(): string {
  return localStorage.getItem(TOKEN_KEY) ?? '';
}

export function setToken(token: string): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getToken();
  const res = await fetch(path, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
  });
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    /* 非 JSON 响应 */
  }
  const body = (data ?? {}) as { ok?: boolean; error?: string };
  if (!res.ok || body.ok === false) {
    if (res.status === 401) setToken('');
    throw new ApiError(res.status, body.error || `请求失败（${res.status}）`);
  }
  return data as T;
}

export const api = {
  login: (username: string, password: string) =>
    req<{ ok: boolean; token: string; user: string }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  stats: () => req<StatsResp>('/api/admin/stats'),
  users: (q = '') => req<{ ok: boolean; total: number; users: AdminUser[] }>(`/api/admin/users?q=${encodeURIComponent(q)}`),
  deleteUsers: (usernames: string[]) =>
    req<{ ok: boolean; deleted: { username: string; removed: boolean }[] }>('/api/admin/users-delete', {
      method: 'POST',
      body: JSON.stringify({ usernames }),
    }),
  setPassword: (username: string, password: string) =>
    req<{ ok: boolean }>('/api/admin/set-password', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  settings: () => req<{ ok: boolean; allowRegister: boolean; needMigrate?: boolean }>('/api/admin/settings'),
  setRegistration: (allowRegister: boolean) =>
    req<{ ok: boolean; allowRegister: boolean }>('/api/admin/settings', {
      method: 'POST',
      body: JSON.stringify({ allowRegister }),
    }),
  logs: (params: Record<string, string>) => req<LogsResp>(`/api/admin/logs?${new URLSearchParams(params).toString()}`),
};
