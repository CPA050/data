// functions/_lib/admin.js —— 管理台身份：独立密钥签的管理员令牌 + 名单校验
import { HttpError } from './http.js';
import { verifyToken, signToken } from './auth.js';

/**
 * 管理台令牌用独立密钥签（ADMIN_SECRET），和主站的用户令牌完全不通用：
 * 拿主站的登录 token 来调管理接口一律 401。
 */
export function adminSecret(env) {
  if (env.ADMIN_SECRET) return env.ADMIN_SECRET;
  if (env.AUTH_SECRET) return env.AUTH_SECRET + '::admin';
  throw new HttpError(500, '服务端未配置 ADMIN_SECRET 环境变量');
}

/** 管理员名单：ADMIN_USERNAMES="shlqm,202402027"（逗号分隔，大小写敏感） */
export function adminNames(env) {
  return String(env.ADMIN_USERNAMES || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function isAdminName(env, username) {
  return adminNames(env).includes(String(username));
}

export async function signAdminToken(env, username) {
  return signToken(username, adminSecret(env), 12 * 3600);
}

export async function currentAdmin(request, env) {
  const header = request.headers.get('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const payload = await verifyToken(token, adminSecret(env));
  if (!payload || !payload.u) throw new HttpError(401, '管理登录已过期，请重新登录');
  if (!isAdminName(env, payload.u)) throw new HttpError(403, '当前账号没有管理权限');
  return String(payload.u);
}
