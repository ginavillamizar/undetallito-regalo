const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const root = path.join(__dirname, '..');
const envPath = path.join(root, '.env.local');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const calendarHandler = require('../api/calendar');
const verifyHandler = require('../api/verify-payment');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

function wrapRes(res) {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(obj));
    return res;
  };
  return res;
}

const port = Number(process.env.PORT || 8435);
const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  req.query = parsed.query || {};
  wrapRes(res);

  if (parsed.pathname === '/api/calendar' || parsed.pathname === '/api/verify-payment') {
    let bodyStr = '';
    req.on('data', (chunk) => { bodyStr += chunk; });
    req.on('end', () => {
      if (bodyStr) {
        try { req.body = JSON.parse(bodyStr); } catch (e) { req.body = bodyStr; }
      }
      const handler = parsed.pathname === '/api/calendar' ? calendarHandler : verifyHandler;
      Promise.resolve(handler(req, res)).catch((err) => {
        res.status(500).json({ ok: false, error: err.message });
      });
    });
    return;
  }

  const rel = parsed.pathname === '/' ? '/index.html' : parsed.pathname;
  const safePath = path.normalize(path.join(root, rel));
  if (!safePath.startsWith(root) || !fs.existsSync(safePath) || fs.statSync(safePath).isDirectory()) {
    res.status(404).end('Not found');
    return;
  }
  const ext = path.extname(safePath);
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  fs.createReadStream(safePath).pipe(res);
});

server.listen(port, () => {
  console.log(`UnDetallito full-stack server listening on http://localhost:${port}`);
});
