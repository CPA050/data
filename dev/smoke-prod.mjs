// 线上冒烟：确认安全头没把主站搞坏（登录页能渲染、无控制台错误）
import { chromium } from 'playwright-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('page: ' + e.message));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 160));
});

await page.goto('https://data-1i1.pages.dev/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForSelector('input[name="username"]', { timeout: 30000 });
const title = await page.title();
const hasForm = await page.isVisible('input[name="password"], input[name="username"]');
const cssLoaded = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
await page.screenshot({ path: 'C:/Users/cpa/Desktop/dsh/repo/screens/smoke-prod-login.png' });
console.log(JSON.stringify({ title, hasForm, cssLoaded, errors }, null, 2));
await browser.close();
