// functions/api/admin/set-password.js —— 重置某个账号的密码（管理员兜底手段）
import { route, json, readJson, HttpError } from '../../_lib/http.js';
import { currentAdmin } from '../../_lib/admin.js';
import { hashPassword } from '../../_lib/auth.js';
import { usersPasswordColumn } from '../../_lib/schema.js';

export const onRequestPost = route(async ({ request, env }) => {
  await currentAdmin(request, env);
  const body = await readJson(request);
  const username = String(body.username || '').trim();
  const password = String(body.password || '');
  if (!username) throw new HttpError(400, '缺少用户名');
  if (password.length < 6) throw new HttpError(400, '新密码至少 6 位');
  if (password.length > 128) throw new HttpError(400, '密码过长');

  const row = await env.exam_db.prepare('SELECT username FROM users WHERE username = ?').bind(username).first();
  if (!row) throw new HttpError(404, '没有这个账号');

  const col = await usersPasswordColumn(env);
  await env.exam_db.prepare(`UPDATE users SET ${col} = ? WHERE username = ?`).bind(await hashPassword(password), username).run();
  return json({ ok: true, username });
});
