// 线上验证：管理台注册开关 ↔ 主站行为
const ADMIN = 'https://data-admin-aqe.pages.dev';
const MAIN = 'https://data-1i1.pages.dev';

async function j(url, opt = {}) {
  const res = await fetch(url, opt);
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text.slice(0, 200);
  }
  return { status: res.status, body };
}

const out = {};
const login = await j(`${ADMIN}/api/admin/login`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'datum-admin-2026' }),
});
out.login = login.status;
if (login.status !== 200) {
  console.log(JSON.stringify({ ...out, fatal: login.body }, null, 2));
  process.exit(1);
}
const token = login.body.token;
const auth = { authorization: `Bearer ${token}` };

out.settingsBefore = (await j(`${ADMIN}/api/admin/settings`, { headers: auth })).body;

// 关闭
out.close = (await j(`${ADMIN}/api/admin/settings`, {
  method: 'POST',
  headers: { ...auth, 'content-type': 'application/json' },
  body: JSON.stringify({ allowRegister: false }),
})).body;

// 主站行为
const stranger = `zz_reg_test_${Date.now() % 100000}`;
out.mainCheckClosed = (await j(`${MAIN}/api/auth`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ action: 'check', username: stranger }),
})).body;
out.mainSetClosed = await j(`${MAIN}/api/auth`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ action: 'set', username: stranger, password: '123456' }),
});
out.mainOldUserLoginClosed = (await j(`${MAIN}/api/auth`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ action: 'check', username: 'shlqm' }),
})).body;

// 重新开放
out.open = (await j(`${ADMIN}/api/admin/settings`, {
  method: 'POST',
  headers: { ...auth, 'content-type': 'application/json' },
  body: JSON.stringify({ allowRegister: true }),
})).body;

out.mainCheckOpen = (await j(`${MAIN}/api/auth`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ action: 'check', username: stranger }),
})).body;

console.log(JSON.stringify(out, null, 2));
