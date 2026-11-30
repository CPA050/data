// functions/api/admin/logs.js —— 访问日志：分页 + 按账号/动作/时间筛选，时间精确到秒
import { route, json } from '../../_lib/http.js';
import { currentAdmin } from '../../_lib/admin.js';

export const onRequestGet = route(async ({ request, env }) => {
  await currentAdmin(request, env);
  const url = new URL(request.url);
  const page = Math.max(Number(url.searchParams.get('page')) || 1, 1);
  const size = Math.min(Math.max(Number(url.searchParams.get('size')) || 50, 1), 200);
  const user = String(url.searchParams.get('user') || '').trim();
  const action = String(url.searchParams.get('action') || '').trim();
  const status = String(url.searchParams.get('status') || '').trim();
  const since = String(url.searchParams.get('since') || '').trim(); // ISO
  const until = String(url.searchParams.get('until') || '').trim();

  const where = [];
  const args = [];
  if (user) {
    where.push('(username = ? OR username LIKE ?)');
    args.push(user, `%${user}%`);
  }
  if (action) {
    where.push('action LIKE ?');
    args.push(`%${action}%`);
  }
  if (status === 'ok') where.push('status >= 200 AND status < 400');
  if (status === 'fail') where.push('status = 0 OR status >= 400');
  if (since) {
    where.push('created_at >= ?');
    args.push(since);
  }
  if (until) {
    where.push('created_at <= ?');
    args.push(until);
  }
  const clause = where.length ? 'WHERE ' + where.join(' AND ') : '';

  let total = 0;
  let rows = [];
  try {
    const count = await env.exam_db.prepare(`SELECT COUNT(*) AS n FROM activity_log ${clause}`).bind(...args).first();
    total = Number(count && count.n ? count.n : 0);
    const res = await env.exam_db
      .prepare(
        `SELECT id, username, method, path, action, status, duration_ms, ip, country, ua, created_at
           FROM activity_log ${clause}
          ORDER BY id DESC
          LIMIT ? OFFSET ?`,
      )
      .bind(...args, size, (page - 1) * size)
      .all();
    rows = res.results || [];
  } catch (e) {
    // 还没跑迁移时给出可读提示，而不是 500
    if (String(e.message || '').includes('no such table')) {
      return json({ ok: false, needMigrate: true, error: '日志表还不存在，请先执行 migrations/0006_activity_log.sql', logs: [], total: 0 });
    }
    throw e;
  }

  return json({
    ok: true,
    total,
    page,
    size,
    pages: Math.max(Math.ceil(total / size), 1),
    logs: rows.map((r) => ({
      id: Number(r.id),
      username: r.username || '',
      method: r.method,
      path: r.path,
      action: r.action || '',
      status: Number(r.status || 0),
      duration: Number(r.duration_ms || 0),
      ip: r.ip || '',
      country: r.country || '',
      ua: r.ua || '',
      at: r.created_at,
    })),
  });
});
