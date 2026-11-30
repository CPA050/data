// functions/api/admin/login.js —— 管理员登录：用主站同一张 users 表校验密码
import { route, json, readJson, HttpError } from '../../_lib/http.js';
import { verifyPassword, isLegacyPlain } from '../../_lib/auth.js';
import { usersPasswordColumn } from '../../_lib/schema.js';
import { adminNames, isAdminName, signAdminToken } from '../../_lib/admin.js';

function storedHash(row) {
  return row ? row.password_hash || row.password || '' : '';
}

export const onRequestPost = route(async ({ request, env }) => {
  const body = await readJson(request);
  const username = String(body.username || '').trim();
  const password = String(body.password || '');
  const names = adminNames(env);
  if (!names.length) throw new HttpError(500, '还没配置管理员名单（ADMIN_USERNAMES）');
  if (!username || !password) throw new HttpError(400, '请输入用户名和密码');

  const row = await env.exam_db.prepare('SELECT * FROM users WHERE username = ?').bind(username).first();
  const stored = storedHash(row);
  // 不在名单里的账号：校验照做（防止用响应时间试探），但一律按"没有管理权限"回绝
  const ok = !!row && (await verifyPassword(password, stored));
  if (!ok) throw new HttpError(401, '用户名或密码错误');
  if (!isAdminName(env, username)) throw new HttpError(403, '这个账号不是管理员');

  // 顺手把老库明文密码升级成哈希（和主站登录同一套逻辑）
  if (isLegacyPlain(stored)) {
    const col = await usersPasswordColumn(env);
    try {
      const { hashPassword } = await import('../../_lib/auth.js');
      await env.exam_db.prepare(`UPDATE users SET ${col} = ? WHERE username = ?`).bind(await hashPassword(password), username).run();
    } catch (e) {
      console.warn('密码哈希升级失败', e.message);
    }
  }

  return json({ ok: true, token: await signAdminToken(env, username), user: username, admins: names });
});

export const onRequestGet = route(async ({ env }) => {
  // 前端用来判断"到底配了哪些管理员"，只回数量与自己的名字，不泄露名单
  const names = adminNames(env);
  return json({ ok: true, configured: names.length > 0, count: names.length, missingTable: false });
});
