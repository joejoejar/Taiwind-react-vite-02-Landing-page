import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

async function waitForServer(url, timeout = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch (e) {}
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error('Server did not respond in time: ' + url);
}

const url = process.argv[2] || 'http://localhost:5174';
const out = process.argv[3] || 'screenshots/fullpage.png';

(async () => {
  const dir = path.dirname(out);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  // Start a simple static server serving the built `dist` folder.
  const http = await import('http');
  const mime = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.json': 'application/json'
  };
  const root = path.resolve(process.cwd(), 'dist');
  const port = 5174;

  const server = http.createServer((req, res) => {
    try {
      let reqPath = decodeURIComponent(req.url.split('?')[0]);
      if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
      const filePath = path.join(root, reqPath.replace(/^\//, ''));
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath);
        res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not found');
      }
    } catch (e) {
      res.writeHead(500);
      res.end(String(e));
    }
  });

  await new Promise((resolve, reject) => {
    server.listen(port, (err) => {
      if (err) reject(err); else resolve();
    });
  });

  const liveUrl = `http://localhost:${port}`;
  console.log('Static server started at', liveUrl);

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 1024 });
  await page.goto(liveUrl, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: out, fullPage: true });
  await browser.close();
  console.log('Saved screenshot to', out);

  server.close();
  console.log('Static server stopped');
})().catch(err => { console.error(err); process.exit(1); });
