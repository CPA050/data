// dev/push.mjs —— 用 GitHub Git Data API 把 admin/ 推到 CPA050/data-admin
// 用法：GH_TOKEN=xxx node dev/push.mjs [--dry]
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OWNER = 'CPA050';
const REPO = 'data-admin';
const BRANCH = 'main';
const MESSAGE = `feat: 管理台首发（账号列表/注册时间/秒级日志/删除账号/重置密码）

- 与主站共用 D1 exam_db，不复制数据
- 管理令牌独立密钥（ADMIN_SECRET），名单 ADMIN_USERNAMES
- 概览统计 + 7 天柱状图；账号增删与密码重置；日志按账号/动作/状态筛选分页
- 界面沿用主站视觉（冷灰/直角/钴蓝/发丝线）`;

const TOKEN = process.env.GH_TOKEN || '';
const DRY = process.argv.includes('--dry');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'dist', '.wrangler', '.git']);

async function walk(dir, base = '') {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.name.endsWith('.db') || entry.name.endsWith('.db-journal') || entry.name === '_admin.sql') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, rel)));
    else out.push({ rel, full });
  }
  return out;
}

async function gh(method, url, body) {
  const res = await fetch(`https://api.github.com${url}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'datum-admin-push',
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }
  if (!res.ok) throw new Error(`${method} ${url} → ${res.status} ${text.slice(0, 300)}`);
  return data;
}

const files = await walk(root);
console.log(`准备推送 ${files.length} 个文件到 ${OWNER}/${REPO}@${BRANCH}`);

const tree = [];
for (const f of files) {
  const buf = await readFile(f.full);
  const enc = buf.toString('base64');
  const blob = await gh('POST', `/repos/${OWNER}/${REPO}/git/blobs`, { content: enc, encoding: 'base64' });
  tree.push({ path: f.rel, mode: '100644', type: 'blob', sha: blob.sha });
}

const newTree = await gh('POST', `/repos/${OWNER}/${REPO}/git/trees`, { tree });
console.log('tree', newTree.sha);

let parent = null;
try {
  const ref = await gh('GET', `/repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`);
  parent = ref.object.sha;
} catch {
  console.log('分支还不存在，将新建');
}

const commit = await gh('POST', `/repos/${OWNER}/${REPO}/git/commits`, {
  message: MESSAGE,
  tree: newTree.sha,
  parents: parent ? [parent] : [],
});
console.log('commit', commit.sha);

if (DRY) {
  console.log('dry run，不更新分支');
} else if (parent) {
  await gh('PATCH', `/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, { sha: commit.sha, force: true });
  console.log('✅ 已更新分支');
} else {
  await gh('POST', `/repos/${OWNER}/${REPO}/git/refs`, { ref: `refs/heads/${BRANCH}`, sha: commit.sha });
  console.log('✅ 已创建分支');
}
console.log(`https://github.com/${OWNER}/${REPO}/commit/${commit.sha}`);
