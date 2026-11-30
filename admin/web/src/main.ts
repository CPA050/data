import './style.css';
import { api, ApiError, getToken, setToken, type AdminUser, type LogRow, type StatsResp } from './api';

const app = document.getElementById('app')!;

type View = 'overview' | 'users' | 'logs' | 'settings';

interface State {
  view: View;
  me: string;
  stats: StatsResp | null;
  users: AdminUser[];
  userQuery: string;
  selected: Set<string>;
  logs: LogRow[];
  logTotal: number;
  logPages: number;
  logPage: number;
  logUser: string;
  logAction: string;
  logStatus: string;
  allowRegister: boolean;
  settingsLoaded: boolean;
  busy: boolean;
}

const state: State = {
  view: 'overview',
  me: '',
  stats: null,
  users: [],
  userQuery: '',
  selected: new Set(),
  logs: [],
  logTotal: 0,
  logPages: 1,
  logPage: 1,
  logUser: '',
  logAction: '',
  logStatus: '',
  allowRegister: true,
  settingsLoaded: false,
  busy: false,
};

const esc = (s: unknown): string =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

/** 统一按北京时间显示，日志精确到秒 */
function fmt(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso.includes('T') || iso.endsWith('Z') ? iso : iso.replace(' ', 'T') + 'Z');
  if (Number.isNaN(d.getTime())) return iso;
  const t = new Date(d.getTime() + 8 * 3600_000).toISOString();
  return `${t.slice(0, 10)} ${t.slice(11, 19)}`;
}

function fmtShort(iso: string): string {
  if (!iso) return '从未';
  const d = new Date(iso.includes('T') || iso.endsWith('Z') ? iso : iso.replace(' ', 'T') + 'Z');
  if (Number.isNaN(d.getTime())) return iso;
  const min = Math.floor((Date.now() - d.getTime()) / 60000);
  if (min < 1) return '刚刚';
  if (min < 60) return `${min} 分钟前`;
  if (min < 60 * 24) return `${Math.floor(min / 60)} 小时前`;
  if (min < 60 * 24 * 30) return `${Math.floor(min / 1440)} 天前`;
  return fmt(iso).slice(0, 10);
}

function online(lastSeen: string): boolean {
  if (!lastSeen) return false;
  const t = new Date(lastSeen).getTime();
  return Date.now() - t < 30 * 60_000;
}

/* ---------------- toast / 对话框 ---------------- */

let toastHost: HTMLElement | null = null;
function toast(text: string, bad = false): void {
  if (!toastHost) {
    toastHost = document.createElement('div');
    toastHost.className = 'toast-host';
    document.body.appendChild(toastHost);
  }
  const el = document.createElement('div');
  el.className = 'toast' + (bad ? ' bad' : '');
  el.textContent = text;
  toastHost.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function confirmDialog(title: string, body: string, danger = false): Promise<boolean> {
  return new Promise((resolve) => {
    const mask = document.createElement('div');
    mask.className = 'mask';
    mask.innerHTML = `<div class="dlg"><h3>${esc(title)}</h3><p>${esc(body)}</p>
      <div class="row"><button class="btn" data-r="0">取消</button>
      <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-r="1">确定</button></div></div>`;
    const done = (v: boolean) => {
      mask.remove();
      resolve(v);
    };
    mask.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      if (t === mask) return done(false);
      const btn = t.closest('[data-r]') as HTMLElement | null;
      if (btn) done(btn.dataset.r === '1');
    });
    document.body.appendChild(mask);
  });
}

function inputDialog(title: string, placeholder: string): Promise<string | null> {
  return new Promise((resolve) => {
    const mask = document.createElement('div');
    mask.className = 'mask';
    mask.innerHTML = `<div class="dlg"><h3>${esc(title)}</h3>
      <div class="field"><input class="input" data-role="val" type="text" placeholder="${esc(placeholder)}" /></div>
      <div class="row"><button class="btn" data-r="0">取消</button>
      <button class="btn btn-primary" data-r="1">确定</button></div></div>`;
    const input = mask.querySelector('[data-role="val"]') as HTMLInputElement;
    const done = (v: string | null) => {
      mask.remove();
      resolve(v);
    };
    mask.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      if (t === mask) return done(null);
      const btn = t.closest('[data-r]') as HTMLElement | null;
      if (btn) done(btn.dataset.r === '1' ? input.value : null);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') done(input.value);
    });
    document.body.appendChild(mask);
    input.focus();
  });
}

/* ---------------- 登录 ---------------- */

function renderLogin(message = ''): void {
  app.innerHTML = `<div class="login-wrap"><form class="login-card">
    <div class="brand">基准 <small>DATUM · 管理台</small></div>
    <h1>管理员登录</h1>
    <p class="sub">用你在刷题站的账号登录（需在管理员名单里）</p>
    <div class="field"><label for="u">用户名</label><input class="input" id="u" name="username" autocomplete="username" required /></div>
    <div class="field"><label for="p">密码</label><input class="input" id="p" name="password" type="password" autocomplete="current-password" required /></div>
    <button class="btn btn-primary btn-block" type="submit">进入管理台</button>
    <p class="err">${esc(message)}</p>
  </form></div>`;
  const form = app.querySelector('form') as HTMLFormElement;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = (form.querySelector('#u') as HTMLInputElement).value.trim();
    const password = (form.querySelector('#p') as HTMLInputElement).value;
    if (!username || !password) return renderLogin('用户名和密码都要填');
    const btn = form.querySelector('button') as HTMLButtonElement;
    btn.disabled = true;
    btn.textContent = '正在登录…';
    try {
      const res = await api.login(username, password);
      setToken(res.token);
      state.me = res.user;
      await boot();
    } catch (err) {
      renderLogin(err instanceof ApiError ? err.message : '登录失败，请重试');
    }
  });
}

/* ---------------- 框架 ---------------- */

function shellTabs(): string {
  const tabs: [View, string][] = [
    ['overview', '概览'],
    ['users', '账号'],
    ['logs', '日志'],
    ['settings', '设置'],
  ];
  return tabs
    .map(([k, label]) => `<button class="tab" data-tab="${k}" data-on="${state.view === k}">${label}</button>`)
    .join('');
}

function renderShell(body: string): void {
  app.innerHTML = `<div class="shell">
    <header class="top">
      <div class="brand">基准 <small>DATUM · 管理台</small></div>
      <div class="grow"></div>
      <div class="who">管理员 <b>${esc(state.me)}</b></div>
      <button class="btn btn-sm" data-act="logout">退出</button>
    </header>
    <nav class="tabs">${shellTabs()}</nav>
    <main class="main">${body}</main>
  </div>`;
}

/* ---------------- 概览 ---------------- */

function overviewBody(): string {
  const s = state.stats;
  if (!s) return `<div class="empty">加载中…</div>`;
  const max = Math.max(1, ...s.days.map((d) => d.requests));
  const bars = s.days
    .map(
      (d) => `<div class="bar">
        <span class="num">${d.requests}</span>
        <div class="col" style="height:${Math.round((d.requests / max) * 96)}px"></div>
        <span class="day">${d.day.slice(5)}</span>
      </div>`,
    )
    .join('');

  const warn = s.logTableOk
    ? ''
    : `<div class="panel" style="margin-bottom:16px;padding:14px 16px;border-color:#f0d9b5;background:#fffaef">
        日志表还没建好（activity_log），先在主站跑一次 <b class="mono">migrations/0006_activity_log.sql</b>，否则这里只有账号数据。
      </div>`;

  return `${warn}
    <div class="stats">
      <div class="stat"><div class="k">账号</div><div class="v">${s.totals.users}</div></div>
      <div class="stat"><div class="k">题库总量</div><div class="v">${s.totals.questions}</div></div>
      <div class="stat"><div class="k">错题记录</div><div class="v">${s.totals.wrongs}</div></div>
      <div class="stat"><div class="k">收藏</div><div class="v">${s.totals.favs}</div></div>
      <div class="stat"><div class="k">日志条数</div><div class="v">${s.totals.logs}</div></div>
    </div>
    <div class="stats" style="margin-top:12px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
      <div class="stat"><div class="k">今日请求</div><div class="v">${s.today.requests}<small>次</small></div></div>
      <div class="stat"><div class="k">今日活跃</div><div class="v">${s.today.users}<small>人</small></div></div>
    </div>
    <section class="chart">
      <h3>最近 7 天请求量</h3>
      <div class="bars">${bars}</div>
    </section>`;
}

/* ---------------- 账号 ---------------- */

function usersBody(): string {
  const rows = state.users;
  const list = rows.length
    ? rows
        .map(
          (u) => `<tr>
        <td><input type="checkbox" data-pick="${esc(u.username)}" ${state.selected.has(u.username) ? 'checked' : ''} /></td>
        <td><b>${esc(u.username)}</b> ${u.isAdmin ? '<span class="pill admin">管理员</span>' : ''}${
          u.hasPassword ? '' : ' <span class="pill warn">无密码</span>'
        }</td>
        <td class="num">${fmt(u.createdAt)}</td>
        <td class="num">${u.questions}</td>
        <td class="num">${u.wrongs}</td>
        <td class="num">${u.favs}</td>
        <td class="num">${u.actions}</td>
        <td class="num">${online(u.lastSeen) ? '<span class="pill ok">在线</span>' : `<span class="dim">${fmtShort(u.lastSeen)}</span>`}</td>
        <td><div class="actions">
          <button class="btn btn-sm" data-act="reset-pw" data-user="${esc(u.username)}">重置密码</button>
          <button class="btn btn-sm btn-danger" data-act="del-user" data-user="${esc(u.username)}">删除</button>
        </div></td>
      </tr>`,
        )
        .join('')
    : `<tr><td colspan="9"><div class="empty">没有匹配的账号</div></td></tr>`;

  return `<div class="toolbar">
      <input class="input" data-role="user-q" placeholder="搜索用户名" value="${esc(state.userQuery)}" />
      <button class="btn btn-sm" data-act="reload-users">刷新</button>
      <button class="btn btn-sm btn-danger" data-act="del-selected" ${state.selected.size ? '' : 'disabled'}>删除选中（${state.selected.size}）</button>
      <span class="count">共 ${rows.length} 个账号</span>
    </div>
    <div class="panel"><table class="t-users">
      <thead><tr>
        <th style="width:32px"><input type="checkbox" data-act="pick-all" ${rows.length && state.selected.size === rows.length ? 'checked' : ''} /></th>
        <th>用户名</th><th>注册时间</th><th>题目</th><th>错题</th><th>收藏</th><th>操作数</th><th>最近活跃</th><th>操作</th>
      </tr></thead>
      <tbody>${list}</tbody>
    </table></div>`;
}

/* ---------------- 日志 ---------------- */

function statusPill(status: number): string {
  if (status >= 200 && status < 300) return `<span class="pill ok">${status}</span>`;
  if (status >= 300 && status < 400) return `<span class="pill">${status}</span>`;
  if (status >= 400 && status < 500) return `<span class="pill warn">${status}</span>`;
  if (status === 0) return `<span class="pill bad">超时</span>`;
  return `<span class="pill bad">${status}</span>`;
}

function logsBody(): string {
  const rows = state.logs;
  const list = rows.length
    ? rows
        .map(
          (l) => `<tr>
        <td class="num">${fmt(l.at)}</td>
        <td>${l.username ? esc(l.username) : '<span class="dim">匿名</span>'}</td>
        <td><span class="pill">${esc(l.action.split('：')[0])}</span></td>
        <td class="wrap"><span class="mono">${esc(l.method)}</span> ${esc(l.path)}</td>
        <td>${statusPill(l.status)}</td>
        <td class="num">${l.duration} ms</td>
        <td class="num dim">${esc(l.ip || '—')}</td>
      </tr>`,
        )
        .join('')
    : `<tr><td colspan="7"><div class="empty">没有日志（先跑一下主站，日志是访问时自动记的）</div></td></tr>`;

  return `<div class="toolbar">
      <input class="input" data-role="log-user" placeholder="按账号筛选" value="${esc(state.logUser)}" />
      <input class="input" data-role="log-action" placeholder="按动作筛选，如 登录/出题" value="${esc(state.logAction)}" />
      <select class="sel" data-role="log-status">
        <option value="">全部状态</option>
        <option value="ok" ${state.logStatus === 'ok' ? 'selected' : ''}>成功</option>
        <option value="fail" ${state.logStatus === 'fail' ? 'selected' : ''}>失败</option>
      </select>
      <button class="btn btn-sm" data-act="reload-logs">查询</button>
      <span class="count">共 ${state.logTotal} 条 · 第 ${state.logPage}/${state.logPages} 页</span>
    </div>
    <div class="panel"><table class="t-logs">
      <thead><tr><th>时间（北京时间）</th><th>账号</th><th>动作</th><th>请求</th><th>状态</th><th>耗时</th><th>IP</th></tr></thead>
      <tbody>${list}</tbody>
    </table></div>
    <div class="pager">
      <button class="btn btn-sm" data-act="log-prev" ${state.logPage <= 1 ? 'disabled' : ''}>上一页</button>
      <button class="btn btn-sm" data-act="log-next" ${state.logPage >= state.logPages ? 'disabled' : ''}>下一页</button>
      <div class="grow"></div>
      <span>每页 50 条</span>
    </div>`;
}

/* ---------------- 设置 ---------------- */

function settingsBody(): string {
  const on = state.allowRegister;
  return `<section class="panel" style="padding:20px;margin-bottom:16px">
      <h3 style="margin:0 0 6px;font-size:15px">新账号注册</h3>
      <p style="margin:0 0 18px;color:var(--text-3);font-size:13px;line-height:1.7">
        关闭后，<b>已有账号照常登录、照常刷题</b>；陌生人在登录页输入新用户名时会被拦住，并提示「管理员已关闭注册」。<br />
        需要放人进来时，把它重新打开即可。
      </p>
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
        <button class="btn ${on ? '' : 'btn-primary'}" data-act="toggle-register">
          ${on ? '关闭注册' : '重新开放注册'}
        </button>
        <span>${on ? '<span class="pill ok">当前：允许注册</span>' : '<span class="pill bad">当前：已禁止注册</span>'}</span>
      </div>
      ${
        state.settingsLoaded
          ? ''
          : '<p style="margin:14px 0 0;color:var(--warn);font-size:12.5px">读取中…（如果一直不动，通常是主站还没跑 0007_settings.sql）</p>'
      }
    </section>
    <section class="panel" style="padding:20px">
      <h3 style="margin:0 0 6px;font-size:15px">账号清理</h3>
      <p style="margin:0;color:var(--text-3);font-size:13px;line-height:1.7">
        删除账号在「账号」页：勾选后点「删除选中」，或每行的「删除」。<br />
        删除会连该账号的题库、错题、收藏一起清掉，<b>操作日志会保留</b>（方便事后追溯是谁什么时候动的手）。
      </p>
    </section>`;
}

/* ---------------- 渲染/加载 ---------------- */

function render(): void {
  if (state.view === 'overview') renderShell(overviewBody());
  else if (state.view === 'users') renderShell(usersBody());
  else if (state.view === 'settings') renderShell(settingsBody());
  else renderShell(logsBody());
}

async function loadSettings(): Promise<void> {
  try {
    const res = await api.settings();
    state.allowRegister = res.allowRegister;
    state.settingsLoaded = true;
  } catch (e) {
    state.settingsLoaded = false;
    toast(e instanceof ApiError ? e.message : '读取设置失败', true);
  }
}

async function loadStats(): Promise<void> {
  try {
    state.stats = await api.stats();
  } catch (e) {
    toast(e instanceof ApiError ? e.message : '统计加载失败', true);
  }
}

async function loadUsers(): Promise<void> {
  try {
    const res = await api.users(state.userQuery);
    state.users = res.users;
    const names = new Set(res.users.map((u) => u.username));
    state.selected = new Set([...state.selected].filter((n) => names.has(n)));
  } catch (e) {
    toast(e instanceof ApiError ? e.message : '账号加载失败', true);
  }
}

async function loadLogs(): Promise<void> {
  try {
    const res = await api.logs({
      page: String(state.logPage),
      user: state.logUser,
      action: state.logAction,
      status: state.logStatus,
    });
    state.logs = res.logs;
    state.logTotal = res.total;
    state.logPages = res.pages;
    if (res.needMigrate) toast('日志表还没建，先跑 0006_activity_log.sql', true);
  } catch (e) {
    toast(e instanceof ApiError ? e.message : '日志加载失败', true);
  }
}

async function boot(): Promise<void> {
  if (!getToken()) return renderLogin();
  try {
    const stats = await api.stats();
    state.stats = stats;
    state.me = stats.me;
  } catch (e) {
    setToken('');
    return renderLogin(e instanceof ApiError ? e.message : '请重新登录');
  }
  await Promise.all([loadUsers(), loadLogs(), loadSettings()]);
  render();
}

/* ---------------- 事件 ---------------- */

app.addEventListener('click', async (e) => {
  const t = e.target as HTMLElement;
  const tab = t.closest('[data-tab]') as HTMLElement | null;
  if (tab) {
    state.view = tab.dataset.tab as View;
    render();
    if (state.view === 'overview') {
      await loadStats();
      render();
    }
    if (state.view === 'settings') {
      await loadSettings();
      render();
    }
    return;
  }

  const btn = t.closest('[data-act]') as HTMLElement | null;
  if (!btn) return;
  const act = btn.dataset.act;

  if (act === 'logout') {
    setToken('');
    location.reload();
    return;
  }
  if (act === 'toggle-register') {
    const next = !state.allowRegister;
    if (!next) {
      const ok = await confirmDialog(
        '关闭注册',
        '关闭后新用户无法创建账号，已有账号照常登录和刷题。确定关闭？',
        true,
      );
      if (!ok) return;
    }
    btn.setAttribute('disabled', 'disabled');
    try {
      const res = await api.setRegistration(next);
      state.allowRegister = res.allowRegister;
      state.settingsLoaded = true;
      toast(next ? '已重新开放注册' : '已关闭注册，新账号暂时无法创建');
    } catch (err) {
      toast(err instanceof ApiError ? err.message : '设置失败', true);
    }
    render();
    return;
  }
  if (act === 'reload-users') {
    await loadUsers();
    render();
    return;
  }
  if (act === 'del-user') {
    const name = btn.dataset.user || '';
    const ok = await confirmDialog('删除账号', `确定删除「${name}」？题库、错题、收藏会一起删掉，删了就找不回来。`, true);
    if (!ok) return;
    try {
      const res = await api.deleteUsers([name]);
      const item = res.deleted[0];
      toast(item && item.removed ? `已删除「${name}」` : '没有删到（可能已被删）', !(item && item.removed));
    } catch (err) {
      toast(err instanceof ApiError ? err.message : '删除失败', true);
    }
    await Promise.all([loadUsers(), loadStats()]);
    render();
    return;
  }
  if (act === 'del-selected') {
    const names = [...state.selected];
    if (!names.length) return;
    const ok = await confirmDialog('批量删除账号', `确定删除这 ${names.length} 个账号？数据会一起清掉。`, true);
    if (!ok) return;
    try {
      const res = await api.deleteUsers(names);
      toast(`已删除 ${res.deleted.filter((d) => d.removed).length} 个账号`);
      state.selected.clear();
    } catch (err) {
      toast(err instanceof ApiError ? err.message : '删除失败', true);
    }
    await Promise.all([loadUsers(), loadStats()]);
    render();
    return;
  }
  if (act === 'reset-pw') {
    const name = btn.dataset.user || '';
    const pw = await inputDialog(`重置「${name}」的密码`, '新密码（至少 6 位）');
    if (!pw) return;
    if (pw.length < 6) return toast('密码至少 6 位', true);
    try {
      await api.setPassword(name, pw);
      toast(`「${name}」的密码已重置`);
    } catch (err) {
      toast(err instanceof ApiError ? err.message : '重置失败', true);
    }
    return;
  }
  if (act === 'pick-all') {
    const checked = (btn as HTMLInputElement).checked;
    state.selected = checked ? new Set(state.users.map((u) => u.username)) : new Set();
    render();
    return;
  }
  if (act === 'reload-logs') {
    state.logPage = 1;
    await loadLogs();
    render();
    return;
  }
  if (act === 'log-prev') {
    state.logPage = Math.max(1, state.logPage - 1);
    await loadLogs();
    render();
    return;
  }
  if (act === 'log-next') {
    state.logPage = Math.min(state.logPages, state.logPage + 1);
    await loadLogs();
    render();
    return;
  }
});

app.addEventListener('change', (e) => {
  const t = e.target as HTMLInputElement;
  if (t.dataset.pick) {
    if (t.checked) state.selected.add(t.dataset.pick);
    else state.selected.delete(t.dataset.pick);
    render();
    return;
  }
  if (t.dataset.role === 'log-status') {
    state.logStatus = t.value;
    return;
  }
});

let searchTimer = 0;
app.addEventListener('input', (e) => {
  const t = e.target as HTMLInputElement;
  if (t.dataset.role === 'user-q') {
    state.userQuery = t.value;
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(async () => {
      await loadUsers();
      render();
    }, 260);
    return;
  }
  if (t.dataset.role === 'log-user') state.logUser = t.value;
  if (t.dataset.role === 'log-action') state.logAction = t.value;
});

/* ---------------- 启动 ---------------- */

void boot();

export {};
