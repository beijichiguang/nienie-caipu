const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const RECIPES_FILE = path.join(__dirname, 'data', 'recipes.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.json', '.svg']);
const NO_CACHE_EXTS = new Set(['.html', '.css', '.js', '.json']);

function makeEtag(buf) {
  return '"' + crypto.createHash('sha1').update(buf).digest('base64url').slice(0, 16) + '"';
}

function sendBuffer(req, res, data, ext, cacheControl) {
  const etag = makeEtag(data);
  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, { ETag: etag, 'Cache-Control': cacheControl });
    res.end();
    return;
  }

  const headers = {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': cacheControl,
    ETag: etag,
    Vary: 'Accept-Encoding',
  };

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (COMPRESSIBLE_EXTS.has(ext) && data.length > 512) {
    if (acceptEncoding.includes('br')) {
      zlib.brotliCompress(data, (err, compressed) => {
        if (err) {
          res.writeHead(200, headers);
          res.end(req.method === 'HEAD' ? undefined : data);
          return;
        }
        res.writeHead(200, { ...headers, 'Content-Encoding': 'br' });
        res.end(req.method === 'HEAD' ? undefined : compressed);
      });
      return;
    }
    if (acceptEncoding.includes('gzip')) {
      zlib.gzip(data, (err, compressed) => {
        if (err) {
          res.writeHead(200, headers);
          res.end(req.method === 'HEAD' ? undefined : data);
          return;
        }
        res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip' });
        res.end(req.method === 'HEAD' ? undefined : compressed);
      });
      return;
    }
  }

  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : data);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  // Read-only server-side recipe API
  if (urlPath === '/api/recipes') {
    fs.readFile(RECIPES_FILE, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: '无法读取菜谱数据' }));
        return;
      }
      sendBuffer(req, res, data, '.json', 'no-cache, must-revalidate');
    });
    return;
  }

  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safePath === '/' ? 'index.html' : safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const cacheControl = NO_CACHE_EXTS.has(ext)
      ? 'no-cache, must-revalidate'
      : 'public, max-age=31536000, immutable';

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }
      sendBuffer(req, res, data, ext, cacheControl);
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`家禾万事兴菜谱应用已启动: http://localhost:${PORT}`);
});
