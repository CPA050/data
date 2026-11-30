// functions/api/admin/users-delete.js —— 删除账号（连题库、错题、收藏、日志一并清掉）
import { route, json, readJson, HttpError } from '../../_lib/http.js';
import { currentAdmin, isAdminName } from '../../_lib/admin.js';

export const onRequestPost = route(async ({ request, env }) => {
  const me = await currentAdmin(request, env);
  const body = await readJson(request);
  const targets = Array.isArray(body.usernames) ? body.usernames.map((s) => String(s).trim()) : [String(body.username || '').trim()];
  const names = targets.filter(Boolean);
  if (!names.length) throw new HttpError(400, '没告诉我要删谁');
  if (names.length > 50) throw new HttpError(400, '一次最多删 50 个账号');

  for (const name of names) {
    if (name === me) throw new HttpError(400, '不能删掉自己正在用的管理员账号');
    if (isAdminName(env, name)) throw new HttpError(400, `「${name}」是管理员，先把它从管理员名单里去掉再删`);
  }

  const report = [];
  for (const name of names) {
    const db = env.exam_db;
    // 顺序：先删从属数据，最后删账号本身
    const q = await db.prepare('DELETE FROM questions WHERE user_id = ?').bind(name).run();
    const w = await db.prepare('DELETE FROM wrong_questions WHERE user_id = ?').bind(name).run();
    const f = await db.prepare('DELETE FROM favorites WHERE user_id = ?').bind(name).run();
    const u = await db.prepare('DELETE FROM users WHERE username = ?').bind(name).run();
    const removed = !!(u.meta && u.meta.changes);
    report.push({
      username: name,
      removed,
      questions: (q.meta && q.meta.changes) || 0,
      wrongs: (w.meta && w.meta.changes) || 0,
      favs: (f.meta && f.meta.changes) || 0,
    });
  }

  return json({ ok: true, deleted: report });
});
