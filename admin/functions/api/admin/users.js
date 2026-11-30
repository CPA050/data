// functions/api/admin/users.js —— 账号列表：注册时间、数据量、最近活跃、在线状态
import { route, json } from '../../_lib/http.js';
import { currentAdmin, isAdminName } from '../../_lib/admin.js';

export const onRequestGet = route(async ({ request, env }) => {
  await currentAdmin(request, env);
  const url = new URL(request.url);
  const keyword = String(url.searchParams.get('q') || '').trim();
  const limit = Math.min(Math.max(Number(url.searchParams.get('limit')) || 200, 1), 500);

  const like = `%${keyword}%`;
  const rows = await env.exam_db
    .prepare(
      `SELECT u.username AS username,
              u.created_at AS created_at,
              (SELECT COUNT(*) FROM questions q WHERE q.user_id = u.username) AS questions,
              (SELECT COUNT(*) FROM wrong_questions w WHERE w.user_id = u.username) AS wrongs,
              (SELECT COUNT(*) FROM favorites f WHERE f.user_id = u.username) AS favs,
              (SELECT MAX(l.created_at) FROM activity_log l WHERE l.username = u.username) AS last_seen,
              (SELECT COUNT(*) FROM activity_log l WHERE l.username = u.username) AS actions
         FROM users u
        WHERE (? = '' OR u.username LIKE ?)
        ORDER BY u.created_at DESC
        LIMIT ?`,
    )
    .bind(keyword, like, limit)
    .all();

  const list = (rows.results || []).map((r) => ({
    username: String(r.username),
    createdAt: r.created_at || '',
    questions: Number(r.questions || 0),
    wrongs: Number(r.wrongs || 0),
    favs: Number(r.favs || 0),
    lastSeen: r.last_seen || '',
    actions: Number(r.actions || 0),
    isAdmin: isAdminName(env, r.username),
    hasPassword: true,
  }));

  // 有没有密码列里的空值（半注册状态）
  try {
    const col = (await env.exam_db.prepare('PRAGMA table_info(users)').all()).results || [];
    const name = col.map((c) => String(c.name || '').toLowerCase());
    const pwCol = name.includes('password_hash') ? 'password_hash' : 'password';
    const empties = await env.exam_db
      .prepare(`SELECT username FROM users WHERE ${pwCol} IS NULL OR ${pwCol} = ''`)
      .all();
    const set = new Set((empties.results || []).map((r) => String(r.username)));
    for (const u of list) u.hasPassword = !set.has(u.username);
  } catch {
    /* 探测失败就不标 */
  }

  return json({ ok: true, total: list.length, users: list });
});
