import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const SHOT = path.resolve(ROOT, '../repo/screens');
const PORT = 8789;

const errors = [];
const out = {};

const server = spawn(process.execPath, ['dev/server.mjs'], {
  cwd: ROOT,
  env: { ...process.env, PORT: String(PORT), DB_FILE: 'dev/test.db', ADMIN_USERNAMES: 'admin,shlqm' },
  stdio: 'ignore',
});
await new Promise((r) => setTimeout(r, 1200));

const browser = await chromium.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });

  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('input[name="username"]', { timeout: 10000 });
  out.loginTitle = await page.textContent('h1');
  await page.fill('#u', 'admin');
  await page.fill('#p', 'admin123456');
  await page.click('button[type="submit"]');
  await page.waitForSelector('.stats', { timeout: 10000 });
  await page.waitForTimeout(500);

  out.overview = await page.evaluate(() => {
    const stats = [...document.querySelectorAll('.stat')].map((s) => ({
      k: s.querySelector('.k')?.textContent?.trim(),
      v: s.querySelector('.v')?.textContent?.trim(),
    }));
    return {
      stats,
      bars: document.querySelectorAll('.bar').length,
      who: document.querySelector('.who b')?.textContent?.trim(),
      tabs: [...document.querySelectorAll('.tab')].map((t) => t.textContent.trim()),
    };
  });
  await page.screenshot({ path: `${SHOT}/admin-1-overview.png` });

  // 账号页
  await page.click('[data-tab="users"]');
  await page.waitForSelector('table tbody tr', { timeout: 8000 });
  out.users = await page.evaluate(() => ({
    rows: [...document.querySelectorAll('tbody tr')].map((tr) =>
      [...tr.querySelectorAll('td')].map((td) => td.textContent.replace(/\s+/g, ' ').trim()).slice(1, 8),
    ),
    count: document.querySelector('.count')?.textContent?.trim(),
  }));
  await page.screenshot({ path: `${SHOT}/admin-2-users.png` });

  // 删除一个账号（确认框点确定）
  await page.click('[data-act="del-user"][data-user="lqm"]');
  await page.waitForSelector('.mask .dlg', { timeout: 5000 });
  out.confirmText = await page.textContent('.dlg p');
  await page.screenshot({ path: `${SHOT}/admin-3-confirm.png` });
  await page.click('.dlg [data-r="1"]');
  await page.waitForTimeout(900);
  out.afterDelete = await page.evaluate(() => ({
    rows: document.querySelectorAll('tbody tr').length,
    toast: document.querySelector('.toast')?.textContent?.trim(),
    count: document.querySelector('.count')?.textContent?.trim(),
  }));

  // 日志页
  await page.click('[data-tab="logs"]');
  await page.waitForSelector('table tbody tr', { timeout: 8000 });
  out.logs = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('tbody tr')].slice(0, 3).map((tr) =>
      [...tr.querySelectorAll('td')].map((td) => td.textContent.replace(/\s+/g, ' ').trim()),
    );
    return { sample: rows, total: document.querySelector('.count')?.textContent?.trim() };
  });
  await page.screenshot({ path: `${SHOT}/admin-4-logs.png` });

  // 日志筛选：只看失败
  await page.selectOption('[data-role="log-status"]', 'fail');
  await page.click('[data-act="reload-logs"]');
  await page.waitForTimeout(700);
  out.logsFail = await page.evaluate(() => ({
    rows: document.querySelectorAll('tbody tr').length,
    pills: [...document.querySelectorAll('tbody tr .pill')].slice(0, 3).map((p) => p.textContent.trim()),
  }));

  // 手机尺寸
  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await phone.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'domcontentloaded' });
  await phone.fill('#u', 'admin');
  await phone.fill('#p', 'admin123456');
  await phone.click('button[type="submit"]');
  await phone.waitForSelector('.stats', { timeout: 10000 });
  await phone.waitForTimeout(400);
  await phone.screenshot({ path: `${SHOT}/admin-5-phone.png`, fullPage: true });
  await phone.click('[data-tab="logs"]');
  await phone.waitForTimeout(600);
  await phone.screenshot({ path: `${SHOT}/admin-6-phone-logs.png`, fullPage: true });

  out.errors = errors;
  console.log(JSON.stringify(out, null, 1));
} finally {
  await browser.close();
  server.kill();
}
