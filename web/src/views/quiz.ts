import { api, ApiError } from '../core/api';
import { invalidate, isFavorite, toggleFavorite } from '../core/app';
import { countUp, sleep, vibrate } from '../core/dom';
import {
  choiceIndexes,
  escapeHtml,
  formatAnswer,
  isEssay,
  plainText,
  renderRich,
  sameAnswer,
  shuffle,
  shuffleOptions,
} from '../core/format';
import { pushRecent, saveNote, getNotes, setProgress } from '../core/storage';
import { detectType, isTextAnswer, TYPE_LABEL } from '../core/question-type';
import { record as recordStat } from '../core/stats';
import { notify } from '../ui/toast';
import { closeAllModals, confirm, openModal } from '../ui/modal';
import type { Question, QuizSource, RecordItem } from '../core/types';

export interface QuizOptions {
  questions: Question[];
  source: QuizSource;
  title: string;
  /** 顺序模式：本次从题目的哪个下标开始 */
  startIndex?: number;
  /** 乱序练习：连每道题的选项顺序也打乱 */
  shuffleOptions?: boolean;
  onExit?: () => void;
}

interface QuizRuntime {
  options: QuizOptions;
  idx: number;
  records: Map<number, RecordItem>;
  textDraft: string;
  busy: boolean;
  root: HTMLElement | null;
}

let runtime: QuizRuntime | null = null;
let escapeHandler: ((ev: KeyboardEvent) => void) | null = null;

function current(): Question | null {
  if (!runtime) return null;
  return runtime.options.questions[runtime.idx] ?? null;
}

function recordOf(q: Question): RecordItem {
  const rt = runtime!;
  let rec = rt.records.get(q.id);
  if (!rec) {
    rec = { id: q.id, picked: [], text: '', correct: null, submitted: false, time: Date.now() };
    rt.records.set(q.id, rec);
  }
  return rec;
}

function doneCount(): number {
  const rt = runtime!;
  return rt.options.questions.filter((q) => rt.records.get(q.id)?.submitted).length;
}

function correctCount(): number {
  const rt = runtime!;
  return rt.options.questions.filter((q) => rt.records.get(q.id)?.correct === true).length;
}

/* ---------------- 渲染 ---------------- */


function textMode(q: Question): boolean {
  const t = detectType(q);
  return t === 'blank' || t === 'essay' || t === 'calc' || isEssay(q.a);
}

function renderOptions(q: Question, rec: RecordItem): string {
  if (textMode(q)) {
    return `
      <div class="essay-box">
        <textarea class="textarea" data-role="essay" placeholder="写下你的答案，可以和标准答案比对着看…" ${rec.submitted ? 'readonly' : ''}>${escapeHtml(rec.text)}</textarea>
      </div>`;
  }
  const answer = choiceIndexes(q.a);
  const multi = answer.length > 1;
  return `<div class="opts" data-multi="${multi}">${q.opts
    .map((opt, i) => {
      let st = '';
      if (rec.submitted) {
        if (answer.includes(i)) st = 'correct';
        else if (rec.picked.includes(i)) st = 'wrong';
        else st = 'muted';
      } else if (rec.picked.includes(i)) {
        st = 'picked';
      }
      return `<button class="opt" data-act="pick" data-idx="${i}" data-state="${st}" ${
        rec.submitted ? 'disabled' : ''
      }>
        <span class="opt-key">${String.fromCharCode(65 + i)}</span>
        <span class="opt-text">${renderRich(opt.replace(/^\s*[A-Ha-h]\s*[.、．)：:]\s*/, ''))}</span>
      </button>`;
    })
    .join('')}</div>`;
}

function renderAnswerPanel(q: Question, rec: RecordItem): string {
  if (!rec.submitted) return '';
  const answerText = textMode(q) ? String(q.a) : formatAnswer(q.a, q.opts);
  const mine = textMode(q)
    ? plainText(rec.text) || '（空）'
    : formatAnswer(rec.picked.length ? rec.picked : [], q.opts) || '（未选）';
  if (textMode(q)) {
    const markRow = rec.correct === null || rec.correct === undefined
      ? `<div class="essay-actions">
          <button class="btn btn-sm btn-primary" data-act="ai-grade" ${runtime?.busy ? 'disabled' : ''}>✦ AI 阅卷</button>
          <button class="btn btn-sm" data-act="mark" data-ok="1">我答对了</button>
          <button class="btn btn-sm" data-act="mark" data-ok="0">没答对</button>
        </div>`
      : `<div class="essay-actions"><span class="tag ${rec.correct ? 'tag-ok' : 'tag-bad'}">${rec.correct ? '已标记：答对' : '已标记：答错'}</span></div>`;
    return `<div class="answer-panel">
      <div class="ai-title">参考答案</div>${escapeHtml(answerText)}
      <div class="divider"></div>
      <div class="ai-title" style="color:var(--text-3)">你的作答</div>${escapeHtml(mine)}
      <div class="divider"></div>
      ${markRow}
    </div>`;
  }
  const explain = (q.explain ?? '').trim();
  const verdict =
    rec.correct === true ? '✅ 回答正确' : rec.correct === false ? '❌ 回答错误' : '📖 正确答案';
  const mineRow =
    rec.correct === undefined || rec.correct === null
      ? ''
      : `<br>你的选择：${escapeHtml(mine)}`;
  return `<div class="answer-panel">
    <div class="ai-title">${verdict}</div>
    正确答案：${escapeHtml(formatAnswer(q.a, q.opts))}
    ${mineRow}
    ${
      explain
        ? `<div class="divider"></div><div class="ai-title" style="color:var(--text-3)">解析</div><div class="explain-body">${renderRich(
            explain,
          )}</div>`
        : ''
    }
  </div>`;
}

function renderShell(): string {
  const rt = runtime!;
  const q = current();
  if (!q) return '';
  const rec = recordOf(q);
  const total = rt.options.questions.length;
  const progress = total ? Math.round(((rt.idx + (rec.submitted ? 1 : 0)) / total) * 100) : 0;
  const multi = !textMode(q) && choiceIndexes(q.a).length > 1;

  const fav = isFavorite(q.id);
  const noted = Boolean(getNotes()[String(q.id)]);
  const wrongTag =
    rt.options.source === 'wrong' && q.wrongCount
      ? `<span class="tag tag-danger">错 ${q.wrongCount} 次</span>`
      : '';
  const sub = [q.subject, q.chapter]
    .filter((s): s is string => Boolean(s))
    .map((s) => escapeHtml(s))
    .join(' · ');

  return `
    <div class="quiz-top">
      <button class="text-btn" data-act="exit">退出</button>
      <div class="quiz-count">第 ${rt.idx + 1} 题<em> / ${total}</em></div>
      <div class="header-spacer"></div>
      <button class="text-btn" data-act="nav">答题卡</button>
    </div>
    <div class="quiz-progress"><i style="width:${progress}%"></i></div>
    <div class="quiz-body">
      <div class="q-card">
        <div class="q-meta">
          <span class="q-type">${TYPE_LABEL[detectType(q)]}</span>
        </div>
        <div class="q-text"><span class="q-no">第 ${rt.idx + 1} 题</span>${renderRich(q.q)}</div>
        ${sub || wrongTag ? `<div class="q-sub">${wrongTag}${sub ? `<span>${sub}</span>` : ''}</div>` : ''}
        <div class="q-tools">
          <button class="q-tool" data-act="fav" data-on="${fav}">${fav ? '已收藏' : '收藏'}</button>
          <button class="q-tool" data-act="note" data-on="${noted}">${noted ? '有笔记' : '笔记'}</button>
          <button class="q-tool" data-act="ai">AI 解析</button>
          ${rt.options.source === 'wrong' ? '<button class="q-tool" data-act="master">已掌握</button>' : ''}
        </div>
        ${renderOptions(q, rec)}
        ${renderAnswerPanel(q, rec)}
      </div>
    </div>
    <div class="quiz-foot">
      <button class="btn" data-act="prev" ${rt.idx === 0 ? 'disabled' : ''}>上一题</button>
      ${rec.submitted ? '' : `<button class="btn" data-act="skip">${rt.idx === total - 1 ? '结束' : '下一题'}</button>`}
      ${
        rec.submitted
          ? `<button class="btn btn-primary grow" data-act="next">${rt.idx === total - 1 ? '完成本次' : '下一题'}</button>`
          : `<button class="btn btn-primary grow" data-act="submit">${multi || textMode(q) ? '提交答案' : '查看答案'}</button>`
      }
    </div>`;
}

export function mountQuiz(root: HTMLElement, options: QuizOptions): void {
  const questions = options.shuffleOptions ? options.questions.map((q) => shuffleOptions(q)) : options.questions;
  runtime = {
    options: { ...options, questions },
    idx: Math.min(Math.max(options.startIndex ?? 0, 0), Math.max(options.questions.length - 1, 0)),
    records: new Map(),
    textDraft: '',
    busy: false,
    root,
  };
  paint();
  escapeHandler = (ev: KeyboardEvent) => {
    const rt2 = runtime;
    if (!rt2) return;
    const target = ev.target as HTMLElement | null;
    const typing = Boolean(target && ['input', 'textarea'].includes(target.tagName.toLowerCase()));
    if (ev.key === 'Escape') {
      if (document.querySelector('.modal-layer')) return;
      void askExit();
      return;
    }
    if (typing) return;
    const cur = current();
    if (!cur) return;
    const rec = recordOf(cur);

    if (ev.key === ' ' || ev.key === 'Enter') {
      const submit = rt2.root?.querySelector<HTMLElement>('[data-act="submit"]');
      const next = rt2.root?.querySelector<HTMLElement>('[data-act="next"]');
      if (submit) {
        ev.preventDefault();
        void handleQuiz('submit', submit);
      } else if (next) {
        ev.preventDefault();
        void handleQuiz('next', next);
      }
      return;
    }
    if (ev.key === 'ArrowRight') {
      ev.preventDefault();
      if (rec.submitted) advance();
      else void handleQuiz('submit', rt2.root!.querySelector<HTMLElement>('[data-act="submit"]')!);
      return;
    }
    if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      void handleQuiz('prev', rt2.root!);
      return;
    }
    const key = ev.key.toLowerCase();
    if (/^[1-9]$/.test(key) || /^[a-h]$/.test(key)) {
      const idx = /^[1-9]$/.test(key) ? Number(key) - 1 : key.charCodeAt(0) - 97;
      if (idx < cur.opts.length) {
        ev.preventDefault();
        const btn = rt2.root?.querySelector<HTMLElement>(`.opt[data-idx="${idx}"]`);
        if (btn) void handleQuiz('pick', btn);
      }
      return;
    }
    if (key === 's') void handleQuiz('fav', rt2.root!);
    else if (key === 'n') void handleQuiz('note', rt2.root!);
    else if (key === 'e') void handleQuiz('ai', rt2.root!);
    else if (key === 'g') void handleQuiz('ai-grade', rt2.root!);
    else if (key === '?') void import('../features/shortcuts').then((m) => m.openShortcuts());
  };
  document.addEventListener('keydown', escapeHandler);
  root.addEventListener('submit', (ev) => ev.preventDefault());
  root.addEventListener('input', onInput);
}

function paint(): void {
  const rt = runtime;
  if (!rt?.root) return;
  rt.root.innerHTML = renderShell();
  bindSwipe(rt.root);
}

/**
 * 左右滑动切题：横向拖动时卡片跟手位移，松手超过阈值就切到上一题/下一题。
 * 只在判定为横向手势后才 preventDefault，纵向滚动照常。
 */
function bindSwipe(root: HTMLElement): void {
  const body = root.querySelector<HTMLElement>('.quiz-body');
  const card = root.querySelector<HTMLElement>('.q-card');
  if (!body || !card) return;

  let startX = 0;
  let startY = 0;
  let dx = 0;
  let active = false;
  let axis: 'none' | 'x' | 'y' = 'none';

  const settle = () => {
    card.style.transition = 'transform .22s ease-out, opacity .22s ease-out';
    card.style.transform = '';
    card.style.opacity = '';
  };

  body.addEventListener(
    'touchstart',
    (ev) => {
      if (ev.touches.length !== 1) return;
      startX = ev.touches[0].clientX;
      startY = ev.touches[0].clientY;
      dx = 0;
      active = true;
      axis = 'none';
    },
    { passive: true },
  );

  body.addEventListener(
    'touchmove',
    (ev) => {
      if (!active || ev.touches.length !== 1) return;
      dx = ev.touches[0].clientX - startX;
      const dy = ev.touches[0].clientY - startY;
      if (axis === 'none') {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        axis = Math.abs(dx) > Math.abs(dy) * 1.3 ? 'x' : 'y';
        if (axis === 'x') card.style.transition = 'none';
      }
      if (axis !== 'x') return;
      ev.preventDefault();
      card.style.transform = `translateX(${dx * 0.5}px)`;
      card.style.opacity = String(1 - Math.min(Math.abs(dx) / 640, 0.28));
    },
    { passive: false },
  );

  const finishGesture = () => {
    if (!active) return;
    active = false;
    if (axis !== 'x') return;

    // 横向手势结束后吞掉紧随其后的 click，避免误选选项
    const swallow = (e: Event) => {
      e.stopPropagation();
      e.preventDefault();
    };
    document.addEventListener('click', swallow, true);
    setTimeout(() => document.removeEventListener('click', swallow, true), 340);

    const rt = runtime;
    const total = rt?.options.questions.length ?? 0;
    const width = card.offsetWidth || 320;
    const limit = Math.min(90, width * 0.24);
    const dir = dx < -limit ? 1 : dx > limit ? -1 : 0;
    const canGo = dir > 0 ? (rt?.idx ?? 0) < total - 1 : (rt?.idx ?? 0) > 0;

    if (!dir || !canGo) {
      settle();
      return;
    }
    card.style.transition = 'transform .17s ease-out, opacity .17s ease-out';
    card.style.transform = `translateX(${dir > 0 ? -width : width}px)`;
    card.style.opacity = '0';
    setTimeout(() => {
      if (dir > 0) advance();
      else goPrev();
    }, 168);
  };

  body.addEventListener('touchend', finishGesture, { passive: true });
  body.addEventListener('touchcancel', finishGesture, { passive: true });
}

function goPrev(): void {
  const rt = runtime;
  if (!rt || rt.idx <= 0) return;
  rt.idx -= 1;
  rt.textDraft = '';
  paint();
  rt.root?.querySelector('.quiz-body')?.scrollTo({ top: 0 });
}

function onInput(ev: Event): void {
  const target = ev.target as HTMLTextAreaElement;
  if (target?.dataset.role !== 'essay' || !runtime) return;
  runtime.textDraft = target.value;
}

/* ---------------- 行为 ---------------- */

async function grade(q: Question, rec: RecordItem): Promise<void> {
  const rt = runtime!;
  rec.submitted = true;
  const qtype = detectType(q);
  if (isTextAnswer(qtype)) {
    if (qtype === 'blank') {
      // 填空题：去掉空白与标点后比对，答对直接判对
      const norm = (v: string) => String(v).replace(/[\s，。、；：""''（）()【】\[\]]/g, '').toLowerCase();
      rec.correct = norm(rec.text ?? '') !== '' && norm(rec.text ?? '') === norm(String(q.a ?? ''));
    } else {
      rec.correct = null;
    }
  } else {
    rec.correct = sameAnswer(rec.picked, q.a);
    if (rec.correct) {
      vibrate(10);
      void bumpMastery(q);
      const streak = correctStreak();
      if (streak >= 3 && streak % 3 === 0) notify.ok(`连对 ${streak} 题，保持住`);
    } else {
      vibrate([14, 40, 14]);
      void saveWrong(q, rec);
    }
  }
  note(q, rec);
  paint();
  if (rec.correct && rt.options.questions.length > rt.idx + 1) {
    await sleep(600);
    if (runtime && runtime.idx === rt.idx) advance();
  }
}

/** 每道题只统计一次，用于「练习记录」 */
function note(q: Question, rec: RecordItem): void {
  if (!rec.submitted || rec.correct === null || rec.correct === undefined) return;
  const key = rec as RecordItem & { counted?: boolean };
  if (key.counted) return;
  key.counted = true;
  recordStat(detectType(q), rec.correct === true);
}

function correctStreak(): number {
  const rt = runtime!;
  let streak = 0;
  for (let i = rt.idx; i >= 0; i -= 1) {
    const rec = rt.records.get(rt.options.questions[i].id);
    if (!rec?.submitted) continue;
    if (rec.correct === true) streak += 1;
    else break;
  }
  return streak;
}

/** 答对一题：在错题本里连对 3 次就自动移出 */
async function bumpMastery(q: Question): Promise<void> {
  try {
    const res = await api.wrong.streak(q.q);
    if (!res || !res.tracked) return;
    invalidate('wrong');
    if (res.removed) notify.ok('这题连对 3 次，已从错题本移除');
    else if (res.need === 1) notify.info('这题再对 1 次就移出错题本');
  } catch {
    /* 网络问题就别打扰用户了，下次答对再记 */
  }
}

async function saveWrong(q: Question, rec: RecordItem): Promise<void> {
  // 已经点过「已掌握」的题不再往错题本里塞
  if ((rec as RecordItem & { mastered?: boolean }).mastered) return;
  try {
    await api.wrong.add({
      q: q.q,
      opts: q.opts,
      a: q.a,
      chapter: q.chapter,
      subject: q.subject,
      // 简答/填空把当时写的文字存进 user_choice，错题本里能看见自己写了啥
      user_choice: textMode(q) ? rec.text : rec.picked,
    });
    invalidate('wrong'); // 只标过期：首页/错题页下次进来拿最新数量，不整页闪
  } catch (error) {
    if (error instanceof ApiError && error.status !== 401) notify.error(`错题保存失败：${error.message}`);
  }
}

function advance(): void {
  const rt = runtime!;
  const total = rt.options.questions.length;
  if (rt.idx >= total - 1) {
    void finish();
    return;
  }
  rt.idx += 1;
  rt.textDraft = '';
  paint();
  rt.root?.querySelector('.quiz-body')?.scrollTo({ top: 0 });
}

export function unmountQuiz(): void {
  if (escapeHandler) document.removeEventListener('keydown', escapeHandler);
  escapeHandler = null;
  runtime?.root?.removeEventListener('input', onInput);
  runtime?.root?.replaceChildren();
  runtime = null;
}

async function askExit(): Promise<void> {
  const rt = runtime;
  if (!rt) return;
  const answered = doneCount();
  const ok = await confirm({
    title: '结束本次练习？',
    message: answered ? `已作答 ${answered} 题，退出后进度会保留。` : '还没有开始作答，确定要退出吗？',
    okText: '退出',
    cancelText: '继续答题',
    danger: true,
  });
  if (!ok) return;
  const q = current();
  if (q) saveProgressHint();
  const done = rt.options.onExit;
  unmountQuiz();
  done?.();
}

function saveProgressHint(): void {
  const rt = runtime;
  if (!rt) return;
  if (rt.options.source === 'sequential') setProgress(rt.idx);
  const stems = rt.options.questions.slice(0, 5).map((q) => plainText(q.q).slice(0, 40));
  pushRecent(stems);
}

async function finish(): Promise<void> {
  const rt = runtime!;
  saveProgressHint();
  const root = rt.root;
  const total = rt.options.questions.length;
  const done = doneCount();
  const correct = correctCount();
  const wrong = done - correct;
  const acc = done ? Math.round((correct / done) * 100) : 0;

  unmountQuiz();

  const action = await openModal<'home' | 'retry'>({
    title: '本次完成',
    body: `
      <div class="result-acc">
        <div class="result-acc-num" data-role="acc">0<span>%</span></div>
        <div class="result-acc-label">正确率</div>
      </div>
      <div class="result-stats">
        <div class="result-stat"><div class="result-stat-num ok">${correct}</div><div class="result-stat-label">正确</div></div>
        <div class="result-stat"><div class="result-stat-num bad">${wrong}</div><div class="result-stat-label">错误</div></div>
        <div class="result-stat"><div class="result-stat-num">${done}</div><div class="result-stat-label">已作答</div></div>
      </div>
      <p class="muted small" style="margin:14px 0 0;text-align:center">共 ${total} 题</p>`,
    actions: [
      { label: '返回首页', value: 'home' },
      { label: '再来一组', value: 'retry', variant: 'primary' },
    ],
    onMount: (card) => {
      const node = card.querySelector<HTMLElement>('[data-role="acc"]');
      if (node) countUp(node, acc);
    },
  });

  if (action === 'retry' && root) {
    // 再来一组：原地重开同一套题（随机/乱序的重新洗牌，顺序的从头再来），不用回首页再点一遍
    const questions = rt.options.source === 'all' ? shuffle(rt.options.questions) : rt.options.questions;
    mountQuiz(root, { ...rt.options, questions, startIndex: 0 });
    return;
  }
  rt.options.onExit?.();
}

function markEssay(q: Question, rec: RecordItem, ok: boolean): void {
  rec.correct = ok;
  rec.submitted = true;
  note(q, rec);
  if (ok) {
    vibrate(10);
  } else {
    void saveWrong(q, rec);
  }
  paint();
  if (ok) notify.ok('已记为答对');
}

async function gradeEssay(q: Question, rec: RecordItem): Promise<void> {
  const rt = runtime;
  if (!rt) return;
  rt.busy = true;
  paint();
  try {
    const prompt = [
      `题目：${plainText(q.q)}`,
      `标准答案：${String(q.a)}`,
      `学生回答：${plainText(rec.text) || '（空）'}`,
      '请判断学生回答是否表达了标准答案的主要意思，只输出「得分」或「不得分」。',
    ].join('\n');
    const res = await api.ai.grade(prompt);
    const text = String(res.result || '');
    const ok = text.includes('得分') && !text.includes('不得分');
    rec.correct = ok;
    if (!ok) void saveWrong(q, rec);
    else vibrate(10);
    notify.ok(ok ? 'AI 阅卷：答对' : 'AI 阅卷：答错');
  } catch (error) {
    notify.error(error instanceof ApiError ? error.message : 'AI 阅卷失败，请稍后再试');
  } finally {
    rt.busy = false;
    paint();
  }
}

async function openNote(): Promise<void> {
  const q = current();
  if (!q) return;
  const existing = getNotes()[String(q.id)] ?? '';
  const body = document.createElement('div');
  body.innerHTML = `<textarea class="textarea" data-role="note" rows="6" placeholder="记录解题思路、易错点…">${escapeHtml(existing)}</textarea>`;
  const textarea = body.querySelector('textarea')!;
  const ok = await openModal<boolean>({
    title: '我的笔记',
    body,
    actions: [
      { label: '取消', value: false },
      { label: '保存', value: true, variant: 'primary' },
    ],
    onMount: () => textarea.focus(),
  });
  if (ok) {
    saveNote(q.id, textarea.value);
    notify.ok('笔记已保存');
    paint();
  }
}

async function aiExplain(): Promise<void> {
  const q = current();
  if (!q) return;
  const rec = recordOf(q);
  const prompt = [
    `题目：${plainText(q.q)}`,
    q.opts.length ? `选项：${q.opts.map((o, i) => `${String.fromCharCode(65 + i)}. ${plainText(o)}`).join('；')}` : '',
    `正确答案：${textMode(q) ? q.a : formatAnswer(q.a, q.opts)}`,
    rec.submitted ? `我的作答：${textMode(q) ? rec.text : formatAnswer(rec.picked, q.opts)}` : '',
    '请用中文简洁地讲解：考点、为什么选它、其他选项错在哪、容易混淆的知识点。',
  ]
    .filter(Boolean)
    .join('\n');

  const body = document.createElement('div');
  body.innerHTML = `<div class="answer-panel" data-role="ai"><div class="ai-title">✦ AI 解析中…</div><span data-role="text" class="cursor"></span></div>`;
  void openModal({
    title: 'AI 深度解析',
    body,
    actions: [{ label: '关闭', value: 'close' }],
  });

  const textNode = body.querySelector<HTMLElement>('[data-role="text"]')!;
  const titleNode = body.querySelector<HTMLElement>('.ai-title')!;
  try {
    // 流式：边收边渲染，首字几百毫秒就出现；服务端不支持时自动降级
    let streamed = '';
    const res = await api.ai.explainStream(prompt, (delta) => {
      streamed += delta;
      textNode.innerHTML = `${escapeHtml(streamed).replace(/\n/g, '<br>')}<span class="cursor"></span>`;
    });
    const which = res.provider === 'deepseek' ? 'DeepSeek' : res.provider === 'zhipu' ? '智谱' : '';
    titleNode.textContent = streamed
      ? `✦ AI 解析${which ? ` · ${which}` : ''}${res.cached ? ' · 缓存命中' : ''}`
      : '✦ AI 解析';
    if (!streamed) await typeOutLegacy(textNode, res.text ?? '');
    else textNode.innerHTML = escapeHtml(res.text || streamed).replace(/\n/g, '<br>');
    textNode.classList.remove('cursor');
  } catch (error) {
    const message = error instanceof ApiError ? error.message : 'AI 解析失败，请稍后重试';
    notify.error(message);
    titleNode.textContent = '✦ 解析失败';
    textNode.classList.remove('cursor');
    textNode.textContent = message;
  }
}

/** 旧的打字机效果：保留给降级路径 */
async function typeOutLegacy(textNode: HTMLElement, text: string): Promise<void> {
  for (let i = 0; i < text.length; i += 2) {
    textNode.innerHTML = escapeHtml(text.slice(0, i + 2)).replace(/\n/g, '<br>');
    await sleep(12);
  }
}

function openNav(): void {
  const rt = runtime;
  if (!rt) return;
  const cells = rt.options.questions
    .map((q, i) => {
      const rec = rt.records.get(q.id);
      const st = i === rt.idx ? 'current' : rec?.correct === true ? 'done' : rec?.submitted ? 'wrong' : '';
      return `<button class="nav-cell" data-idx="${i}" data-state="${st}">${i + 1}</button>`;
    })
    .join('');
  void openModal<'finish' | 'close'>({
    title: '题目导航',
    body: `<div class="nav-grid">${cells}</div>
      <div class="legend"><span><i style="background:var(--ok)"></i>答对</span><span><i style="background:var(--danger)"></i>答错</span><span><i style="background:var(--accent)"></i>当前</span></div>`,
    actions: [
      { label: '结束本次练习', value: 'finish', variant: 'danger' },
      { label: '继续', value: 'close', variant: 'primary' },
    ],
    // 导航格子在弹窗内部，点击由这里直接处理（事件委托会先被弹窗吞掉）
    onMount: (card) => {
      card.querySelectorAll<HTMLElement>('.nav-cell').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          if (!Number.isFinite(idx) || !runtime) return;
          runtime.idx = idx;
          runtime.textDraft = '';
          closeAllModals();
          paint();
        });
      });
    },
  }).then((value) => {
    if (value === 'finish') void askExit();
  });
}

export async function handleQuiz(action: string, el: HTMLElement): Promise<boolean> {
  const rt = runtime;
  if (!rt) return false;
  const q = current();
  if (!q) return false;
  const rec = recordOf(q);

  switch (action) {
    case 'pick': {
      if (rec.submitted) return true;
      const idx = Number(el.dataset.idx);
      if (textMode(q)) return true;
      const multi = choiceIndexes(q.a).length > 1;
      if (multi) {
        rec.picked = rec.picked.includes(idx) ? rec.picked.filter((n) => n !== idx) : [...rec.picked, idx];
        paint();
      } else {
        rec.picked = [idx];
        await grade(q, rec);
      }
      return true;
    }
    case 'submit': {
      if (textMode(q)) {
        const box = rt.root?.querySelector<HTMLTextAreaElement>('[data-role="essay"]');
        rec.text = box?.value ?? rt.textDraft;
        if (!rec.text.trim()) {
          notify.info('先写点什么再提交吧');
          return true;
        }
        await grade(q, rec);
      } else {
        if (!rec.picked.length) {
          // 「查看答案」但还没选：直接揭晓正确答案，不判对错、不记错题
          rec.submitted = true;
          paint();
          return true;
        }
        await grade(q, rec);
      }
      return true;
    }
    case 'ai-grade': {
      if (!textMode(q) || runtime?.busy) return true;
      await gradeEssay(q, rec);
      return true;
    }
    case 'mark': {
      if (!textMode(q)) return true;
      markEssay(q, rec, el.dataset.ok === '1');
      return true;
    }
    case 'next':
      advance();
      return true;
    case 'skip':
      // 跳过：不判分、不进错题，直接到下一题；最后一题等于结束本次
      advance();
      return true;
    case 'prev': {
      goPrev();
      return true;
    }
    case 'jump': {
      rt.idx = Number(el.dataset.idx);
      rt.textDraft = '';
      closeAllModals();
      paint();
      return true;
    }
    case 'nav':
      openNav();
      return true;
    case 'exit':
      await askExit();
      return true;
    case 'fav':
      await toggleFavorite(q.id);
      paint();
      return true;
    case 'note':
      await openNote();
      return true;
    case 'ai':
      void aiExplain();
      return true;
    case 'master': {
      // 错题重练里直接标记「已掌握」：移出错题本并跳到下一题，不判分也不进统计
      if (rt.options.source !== 'wrong') return true;
      try {
        await api.wrong.remove([q.id]);
        invalidate('wrong');
        rec.submitted = true;
        rec.correct = null;
        (rec as RecordItem & { mastered?: boolean }).mastered = true;
        notify.ok('已掌握，这题移出错题本了');
        advance();
      } catch (error) {
        notify.error(error instanceof ApiError ? error.message : '操作失败');
      }
      return true;
    }
    default:
      return false;
  }
}
