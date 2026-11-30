// 用本机 Edge 的登录态，为 data-admin 生成一个 classic PAT（然后立即用于推送）
import { chromium } from 'playwright-core';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
const out = {};

try {
  await page.goto('https://github.com/settings/tokens/new', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(1500);
  out.url = page.url();
  const signedIn = !/\/login/.test(page.url());
  out.signedIn = signedIn;
  if (signedIn) {
    // 需要 sudo 模式时会出现 "Confirm password" 页
    out.needSudo = await page.isVisible('input[name="sudo-password"], #sudo_password, input#sudo_password').catch(() => false);
    out.title = await page.title();
  }
} catch (e) {
  out.fatal = String(e).slice(0, 300);
} finally {
  console.log(JSON.stringify(out, null, 2));
  await page.close();
}
