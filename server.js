// Static server for the Vite build output (dist folder), zero dependencies.
// Usage: npm run build  then  npm start, open http://localhost:3000
// The port can be changed via the PORT environment variable.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.join(__dirname, 'dist');
const INDEX = path.join(ROOT, 'index.html');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json'
};

function kirimTeks(req, res, kode, pesan, header = {}) {
  const isi = Buffer.from(pesan, 'utf8');
  res.writeHead(kode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': isi.length,
    'X-Content-Type-Options': 'nosniff',
    ...header
  });
  res.end(req.method === 'HEAD' ? undefined : isi);
}

function kirimBerkas(req, res, berkas, info) {
  const ext = path.extname(berkas).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Content-Length': info.size,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    // HTML selalu divalidasi ulang; aset (termasuk nama ber-hash dari Vite) boleh di-cache
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
  });
  if (req.method === 'HEAD') return res.end();

  const aliran = fs.createReadStream(berkas);
  aliran.on('error', () => res.destroy());
  aliran.pipe(res);
}

// Kirim cangkang SPA (dist/index.html) dengan status tertentu.
// Untuk rute yang tidak ada, React merender halaman 404-nya sendiri.
function kirimIndex(req, res, kode) {
  fs.readFile(INDEX, (err, isi) => {
    if (err) {
      return kirimTeks(
        req,
        res,
        503,
        'No build found. Run "npm run build" first.'
      );
    }
    res.writeHead(kode, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': isi.length,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-cache'
    });
    res.end(req.method === 'HEAD' ? undefined : isi);
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return kirimTeks(req, res, 405, '405 - Method not allowed');
  }

  let jalur;
  try {
    jalur = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return kirimTeks(req, res, 400, '400 - Invalid request');
  }
  if (jalur === '/') jalur = '/index.html';

  // path.join + normalize merapikan '..' sehingga tidak bisa keluar dari folder dist
  const berkas = path.join(ROOT, path.normalize(jalur));
  if (berkas !== ROOT && !berkas.startsWith(ROOT + path.sep)) {
    return kirimTeks(req, res, 404, '404 - Page not found');
  }

  fs.stat(berkas, (err, info) => {
    if (!err && info.isFile()) return kirimBerkas(req, res, berkas, info);

    // Aset (punya ekstensi selain .html) yang tidak ada -> 404 biasa.
    if (path.extname(jalur) && path.extname(jalur).toLowerCase() !== '.html') {
      return kirimTeks(req, res, 404, '404 - File not found');
    }

    // Rute lain ditangani React (halaman 404) dengan status HTTP 404.
    kirimIndex(req, res, 404);
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try: set PORT=3001 && node server.js`);
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

if (!fs.existsSync(INDEX)) {
  console.warn('The dist folder does not exist yet. Run "npm run build" first.');
}

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
