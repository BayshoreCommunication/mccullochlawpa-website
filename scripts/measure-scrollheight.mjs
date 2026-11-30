import puppeteer from 'puppeteer-core';

const routes = process.argv[2] ? JSON.parse(process.argv[2]) : null;
const base = process.env.BASE_URL || 'http://localhost:3111';
const out = process.env.OUT_FILE;
const widths = [412, 1366];

const pages = routes || [
  '/assault-lawyer-tampa',
  '/battery-lawyer-tampa',
  '/best-personal-injury-lawyer-tampa-car-accidents',
  '/best-tampa-personal-injury-lawyer',
  '/catastrophic-injury-lawyer-tampa-florida',
  '/criminal-defense-lawyer-tampa-fl',
  '/domestic-violence-defense-lawyer-tampa',
  '/drunk-driving-accident-lawyer-florida',
  '/fraud-defense-lawyer-tampa',
  '/juvenile-defense-lawyer-tampa',
  '/robbery-defense-attorney-tampa',
  '/sex-crime-defense-lawyer-tampa',
  '/tampa-drug-crimes-lawyer',
  '/tampa-dui-accident-lawyer',
];

const screenshotPage = process.env.SCREENSHOT_PAGE;
const screenshotPath = process.env.SCREENSHOT_PATH;

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
});

const results = {};
for (const width of widths) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 800 });
  for (const route of pages) {
    const failed = [];
    if (width === 412) {
      page.removeAllListeners('requestfailed');
      page.on('requestfailed', (r) => failed.push(r.url()));
    }
    await page.goto(base + route, { waitUntil: 'networkidle0', timeout: 60000 });
    await new Promise((r) => setTimeout(r, 1500));
    const h = await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
      return document.documentElement.scrollHeight;
    });
    await new Promise((r) => setTimeout(r, 500));
    const h2 = await page.evaluate(() => document.documentElement.scrollHeight);
    results[route] = results[route] || {};
    results[route][width] = { scrollHeight: h2, failedRequests: failed };
    if (screenshotPage && screenshotPath && route === screenshotPage && width === 412) {
      await page.screenshot({ path: screenshotPath, fullPage: true });
    }
  }
  await page.close();
}
await browser.close();
if (out) {
  const fs = await import('fs');
  fs.writeFileSync(out, JSON.stringify(results, null, 2));
}
console.log(JSON.stringify(results, null, 2));
