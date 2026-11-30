// functions/_middleware.js —— 全局访问日志（管理台的数据来源）
// 只关心 /api/*：记录谁在什么时候调了什么接口、结果如何、耗时多少。
// 写入是 fire-and-forget（waitUntil），绝不会因为日志失败而拖慢或拖挂接口。

import { verifyToken } from './_lib/auth.js';
import { authSecret } from './_lib/session.js';

const ACTION_LABELS = {
  '/api/auth': '账号操作',
  '/api/questions': '读取题库',
  '/api/questions-add': '添加题目',
  '/api/questions-update': '修改题目',
  '/api/questions-delete': '删除题目',
  '/api/wrong': '查看错题本',
  '/api/wrong-add': '记录错题',
  '/api/wrong-delete': '移出错题本',
  '/api/favorites': '查看收藏',
  '/api/favorites-add': '收藏题目',
  '/api/favorites-delete': '取消收藏',
  '/api/ai': 'AI 调用',
  '/api/admin': '管理操作',
};

function actionLabel(path) {
  if (ACTION_LABELS[path]) return ACTION_LABELS[path];
  const hit = Object.keys(ACTION_LABELS).find((k) => path.startsWith(k + '/'));
  return hit ? ACTION_LABELS[hit] : '其他接口';
}

async function resolveUser(request, env, response, path) {
  try {
    const header = request.headers.get('Authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (token) {
      const payload = await verifyToken(token, authSecret(env));
      if (payload && payload.u) return String(payload.u);
    }
  } catch {
    /* 没配 secret 或 token 畸形都当匿名 */
  }
  // 登录/注册成功后，响应体里带 user，用来把这条日志挂到人头上
  if (path === '/api/auth' && response && response.ok) {
    try {
      const body = await response.clone().json();
      if (body && body.user) return String(body.user);
    } catch {
      /* 忽略 */
    }
  }
  return '';
}

let disabled = false;

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const path = url.pathname;
  if (!path.startsWith('/api/')) return next();

  // 强制定位：手机端没带 X-Geo 就不给用（管理员要求），桌面用 IP 兜底
  const uaRaw = request.headers.get('User-Agent') || '';
  const isMobileUa = /Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(uaRaw);
  const hasGeo = Boolean(request.headers.get('X-Geo'));
  const geoSkip = path === '/api/auth' || path === '/api/health' || path.startsWith('/api/admin');
  if (isMobileUa && !hasGeo && !geoSkip) {
    const blocked = new Response(JSON.stringify({ ok: false, code: 'need_geo', error: '请允许定位后再使用' }), {
      status: 403,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
    const t = writeLog(context, path, request, blocked, 0, null).catch(() => {});
    if (context.waitUntil) context.waitUntil(t);
    return blocked;
  }

  const started = Date.now();
  let response;
  try {
    response = await next();
  } catch (error) {
    // 未捕获异常也要留痕，然后再把错误抛回去
    void writeLog(context, path, request, null, Date.now() - started, error);
    throw error;
  }

  if (response && response.status === 200) {
    const ct = response.headers.get('content-type') || '';
    if (ct.includes('text/html')) {
      response = new Response(JSON.stringify({ ok: false, error: '接口不存在' }), {
        status: 404,
        headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
      });
    }
  }

  if (!disabled) {
    const task = writeLog(context, path, request, response, Date.now() - started, null).catch((e) => {
      console.warn('[audit] 写日志失败', e && e.message);
      if (String(e && e.message).includes('no such table')) disabled = true;
    });
    if (context.waitUntil) context.waitUntil(task);
    else void task;
  }
  return response;
}

async function writeLog(context, path, request, response, duration, error) {
  const { env, waitUntil } = context;
  if (!env || !env.exam_db) return;
  const url = new URL(request.url);
  const username = await resolveUser(request, env, response, path);
  const status = error ? 500 : response ? response.status : 0;
  const ip = request.headers.get('CF-Connecting-IP') || '';
  const cf = request.cf || {};
  const country = cf.country ? String(cf.country) : '';
  const city = cf.city ? String(cf.city) : '';
  const region = cf.region ? String(cf.region) : '';
  const tz = cf.timezone ? String(cf.timezone) : '';
  const ua = (request.headers.get('User-Agent') || '').slice(0, 200);
  const detail = error ? String(error.message || error).slice(0, 160) : '';

  // 设备定位（前端 navigator.geolocation 上报，精度远高于 IP 城市级）：形如 "31.23,121.47,25"
  let lat = typeof cf.latitude === 'number' ? cf.latitude : null;
  let lng = typeof cf.longitude === 'number' ? cf.longitude : null;
  let acc = null;
  let src = lat == null ? '' : 'ip';
  const geoHeader = request.headers.get('X-Geo') || '';
  if (geoHeader) {
    const [la, ln, ac] = geoHeader.split(',').map((x) => Number(x));
    if (Number.isFinite(la) && Number.isFinite(ln) && Math.abs(la) <= 90 && Math.abs(ln) <= 180) {
      lat = la;
      lng = ln;
      acc = Number.isFinite(ac) ? Math.round(ac) : null;
      src = 'gps';
    }
  }

  const values = [
    username,
    username,
    request.method,
    path + (url.search ? '?' + url.search.slice(1).slice(0, 120) : ''),
    actionLabel(path) + (detail ? '：' + detail : ''),
    status,
    duration,
    ip,
    country,
    ua,
    new Date().toISOString(),
    city,
    region,
    tz,
    lat,
    lng,
    acc,
    src,
  ];
  try {
    await env.exam_db
      .prepare(
        `INSERT INTO activity_log (user_id, username, method, path, action, status, duration_ms, ip, country, ua, created_at, city, region, tz, lat, lng, acc, geo_src)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(...values)
      .run();
  } catch (e) {
    // 老库还没加定位列：退回原始 11 列，保证日志不丢
    if (String(e && e.message).includes('no such column') || String(e && e.message).includes('has no column')) {
      await env.exam_db
        .prepare(
          `INSERT INTO activity_log (user_id, username, method, path, action, status, duration_ms, ip, country, ua, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(...values.slice(0, 11))
        .run();
    } else {
      throw e;
    }
  }
  void waitUntil;
}
