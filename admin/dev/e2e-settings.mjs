// 管理台设置页 e2e：登录 → 设置 tab → 关闭注册 → 重新开放
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = process.env.BASE || 'http://localhost:5174';
const OUT = 'C:/Users/cpa/Desktop/dsh/repo/screens';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: EDGE, args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1200, height: 820 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const out = {};
try {
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#u', { timeout: 15000 });
  await page.fill('#u', 'admin');
  await page.fill('#p', 'admin123456');
  await page.click('button[type=submit]');
  await page.waitForSelector('[data-tab="settings"]', { timeout: 15000 });

  await page.click('[data-tab="settings"]');
  await page.waitForSelector('[data-act="toggle-register"]', { timeout: 10000 });

  // 先把状态复位成「允许注册」，才能测「关闭」
  if ((await page.textContent('.pill'))?.includes('已禁止')) {
    await page.click('[data-act="toggle-register"]');
    await page.waitForFunction(
      () => document.querySelector('.pill')?.textContent?.includes('允许注册'),
      null,
      { timeout: 8000 },
    );
  }
  out.pillBefore = await page.textContent('.pill');
  out.btnBefore = (await page.textContent('[data-act="toggle-register"]')).trim();
  await page.screenshot({ path: `${OUT}/admin-7-settings.png` });

  // 关闭注册（会弹确认框）
  await page.click('[data-act="toggle-register"]');
  await page.waitForSelector('.mask .dlg', { timeout: 5000 });
  out.confirmText = (await page.textContent('.mask .dlg p')) || '';
  await page.click('.mask .dlg [data-r="1"]');
  await page.waitForFunction(
    () => document.querySelector('.pill')?.textContent?.includes('已禁止'),
    null,
    { timeout: 8000 },
  );
  out.pillAfterClose = await page.textContent('.pill');
  out.btnAfterClose = (await page.textContent('[data-act="toggle-register"]')).trim();
  await page.screenshot({ path: `${OUT}/admin-8-settings-off.png` });

  // 重新开放
  await page.click('[data-act="toggle-register"]');
  await page.waitForFunction(
    () => document.querySelector('.pill')?.textContent?.includes('允许注册'),
    null,
    { timeout: 8000 },
  );
  out.pillAfterOpen = await page.textContent('.pill');
  out.btnAfterOpen = (await page.textContent('[data-act="toggle-register"]')).trim();
  await page.screenshot({ path: `${OUT}/admin-9-settings-on.png` });

  // 手机宽度
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/admin-10-settings-phone.png` });
  out.phoneOverflow = await page.evaluate(() => {
    const el = document.querySelector('.panel');
    return el ? el.scrollWidth > el.clientWidth + 1 : null;
  });
} catch (e) {
  out.fatal = String(e);
} finally {
  out.errors = errors.slice(0, 5);
  console.log(JSON.stringify(out, null, 2));
  await browser.close();
}
