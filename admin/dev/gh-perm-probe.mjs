// 探测 token 对 data-admin 的写权限
const TOKEN = process.env.GH_TOKEN;
if (!TOKEN) throw new Error('need GH_TOKEN');
const H = { authorization: `Bearer ${TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'dsh' };

const out = {};
for (const p of ['/repos/CPA050/data-admin', '/repos/CPA050/data']) {
  const r = await fetch(`https://api.github.com${p}`, { headers: H });
  const b = await r.json();
  out[p] = { status: r.status, perms: b.permissions, private: b.private, default_branch: b.default_branch };
}

// 尝试写一个小文件到 data-admin
const readme = Buffer.from('# data-admin\n\n基准 · DATUM 管理台（源码见本地 admin/ 目录）\n').toString('base64');
const put = await fetch('https://api.github.com/repos/CPA050/data-admin/contents/README.md', {
  method: 'PUT',
  headers: { ...H, 'content-type': 'application/json' },
  body: JSON.stringify({ message: 'chore: init README', content: readme, branch: 'main' }),
});
out.putDataAdmin = { status: put.status, body: (await put.json()).message };

// 对比：写 data 仓库的临时文件
const put2 = await fetch('https://api.github.com/repos/CPA050/data/contents/_perm_probe.txt', {
  method: 'PUT',
  headers: { ...H, 'content-type': 'application/json' },
  body: JSON.stringify({ message: 'chore: perm probe', content: Buffer.from('probe').toString('base64'), branch: 'main' }),
});
out.putData = { status: put2.status, body: (await put2.json()).message };

console.log(JSON.stringify(out, null, 2));
