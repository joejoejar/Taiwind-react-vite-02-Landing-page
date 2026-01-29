import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const url = process.argv[2] || 'http://localhost:5173';
const out = process.argv[3] || 'screenshots/fullpage2.png';

(async () => {
  const dir = path.dirname(out);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  try {
    const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1024 });
    console.log('Opening', url);
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: out, fullPage: true });
    await browser.close();
    console.log('Saved screenshot to', out);
  } catch (err) {
    console.error('Error capturing screenshot:', err);
    process.exit(1);
  }
})();
