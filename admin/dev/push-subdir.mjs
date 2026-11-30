// 把 admin/ 源码作为一个提交推到 CPA050/data 的 admin/ 子目录
// （现有 PAT 对 data 有 Contents 读写、对 data-admin 没权限）
import fs from 'node:fs';
import path from 'node:path';

const TOKEN = process.env.GH_TOKEN;
if (!TOKEN) throw new Error('need GH_TOKEN');
const H = {
  authorization: `Bearer ${TOKEN}`,
  accept: 'application/vnd.github+json',
  'user-agent': 'dsh',
  'content-type': 'application/json',
};
const OWNER = 'CPA050';
const REPO = 'data';
const BRANCH = 'main';
const ROOT = 'C:/Users/cpa/Desktop/dsh/admin';
const PREFIX = 'admin/';
const SKIP = new Set(['node_modules', 'dist', '.wrangler', '.git']);
const SKIP_EXT = ['.db', '.db-wal', '.db-shm', '.log'];

function walk(dir, base = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...walk(full, rel));
    else {
      if (SKIP_EXT.some((x) => e.name.endsWith(x))) continue;
      if (e.name.startsWith('_')) continue;
      out.push({ full, rel });
    }
  }
  return out;
}

const api = async (p, opt = {}) => {
  const res = await fetch(`https://api.github.com${p}`, { ...opt, headers: H });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  if (!res.ok) throw new Error(`${opt.method || 'GET'} ${p} → ${res.status} ${JSON.stringify(body).slice(0, 200)}`);
  return body;
};

const files = walk(ROOT);
console.log(`files: ${files.length}`);

const ref = await api(`/repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`);
const parent = ref.object.sha;
const baseCommit = await api(`/repos/${OWNER}/${REPO}/git/commits/${parent}`);
console.log(`parent: ${parent.slice(0, 7)}`);

const tree = [];
for (const f of files) {
  const content = fs.readFileSync(f.full);
  const blob = await api(`/repos/${OWNER}/${REPO}/git/blobs`, {
    method: 'POST',
    body: JSON.stringify({ content: content.toString('base64'), encoding: 'base64' }),
  });
  tree.push({ path: PREFIX + f.rel, mode: '100644', type: 'blob', sha: blob.sha });
}
console.log(`blobs: ${tree.length}`);

const newTree = await api(`/repos/${OWNER}/${REPO}/git/trees`, {
  method: 'POST',
  body: JSON.stringify({ base_tree: baseCommit.tree.sha, tree }),
});

const MESSAGE = `feat(admin): 管理台源码入库（账号/日志/注册开关）`;

const commit = await api(`/repos/${OWNER}/${REPO}/git/commits`, {
  method: 'POST',
  body: JSON.stringify({ message: MESSAGE, tree: newTree.sha, parents: [parent] }),
});

await api(`/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, {
  method: 'PATCH',
  body: JSON.stringify({ sha: commit.sha, force: false }),
});

// 顺手删掉刚才探测权限时留下的临时文件
try {
  const probe = await api(`/repos/${OWNER}/${REPO}/contents/_perm_probe.txt?ref=${BRANCH}`);
  await api(`/repos/${OWNER}/${REPO}/contents/_perm_probe.txt`, {
    method: 'DELETE',
    body: JSON.stringify({ message: 'chore: 清理权限探测文件', sha: probe.sha, branch: BRANCH }),
  });
} catch (e) {
  console.log('probe cleanup skipped:', String(e).slice(0, 80));
}

console.log(JSON.stringify({ commit: commit.sha, url: `https://github.com/${OWNER}/${REPO}/commit/${commit.sha}`, files: tree.length }, null, 2));
