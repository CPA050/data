// dev/server.mjs —— 管理台本地联调服务器（node:sqlite 模拟 D1）
// 用法：node admin/dev/server.mjs   （默认 8789 端口，DB_FILE 可指定）
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFile, stat } from 'node:fs/promises';
import { D1Shim } from './d1.mjs';
import { initSchema } from './dbinit.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT || 8789);

const db = new D1Shim(process.env.DB_FILE || ':memory:');
initSchema(db);

const env = {
  exam_db: db,
  ADMIN_SECRET: process.env.ADMIN_SECRET || 'dev-admin-secret',
  ADMIN_USERNAMES: process.env.ADMIN_USERNAMES || 'admin',
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const modCache = new Map();
async function loadFunction(name) {
  if (!/^[a-z0-9/_-]+$/i.test(name)) return null;
  const file = path.join(ROOT, 'functions', 'api', `${name}.js`);
  const st = await stat(file).catch(() => null);
  if (!st) return null;
  const key = `${file}:${Math.round(st.mtimeMs)}`;
  if (!modCache.has(key)) modCache.set(key, import(pathToFileURL(file).href + '?t=' + Math.round(st.mtimeMs)));
  return modCache.get(key);
}

async function readBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return Buffer.concat(chunks);
}

export const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  try {
    if (url.pathname.startsWith('/api/')) {
      const name = url.pathname.slice(5).replace(/\/+$/, '');
      const mod = await loadFunction(name);
      if (!mod) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ ok: false, error: '接口不存在' }));
      }
      const handler =
        req.method === 'GET'
          ? mod.onRequestGet
          : req.method === 'POST'
            ? mod.onRequestPost
            : mod.onRequest || mod.onRequestGet || mod.onRequestPost;
      if (!handler) {
        res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ ok: false, error: '方法不允许' }));
      }
      const bodyBuf = await readBody(req);
      const request = new Request(url.toString(), {
        method: req.method,
        headers: req.headers,
        body: ['GET', 'HEAD'].includes(req.method) ? undefined : bodyBuf,
      });
      const out = await handler({
        request,
        env,
        params: {},
        data: {},
        waitUntil() {},
        next: async () => new Response('', { status: 404 }),
      });
      const resp = out instanceof Response ? out : new Response(String(out));
      res.writeHead(resp.status || 200, Object.fromEntries(resp.headers));
      res.end(Buffer.from(await resp.arrayBuffer()));
      return;
    }

    // 静态文件：优先 dist/，其次 web/（开发时直接把构建产物当站点）
    let rel = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
    let file = path.join(ROOT, 'dist', rel);
    let st = await stat(file).catch(() => null);
    if (!st) {
      file = path.join(ROOT, 'web', rel);
      st = await stat(file).catch(() => null);
    }
    if (!st || !st.isFile()) {
      file = path.join(ROOT, 'dist', 'index.html');
      st = await stat(file).catch(() => null);
    }
    if (!st) {
      res.writeHead(404);
      return res.end('not found');
    }
    const buf = await readFile(file);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  } catch (err) {
    console.error('[dev]', err);
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: false, error: String(err && err.message) }));
  }
});

server.listen(PORT, () => {
  console.log(`管理台本地服务：http://127.0.0.1:${PORT}`);
  console.log(`管理员：${env.ADMIN_USERNAMES}`);
});
