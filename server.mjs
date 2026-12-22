import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']],
  ['/script.js', ['script.js', 'text/javascript; charset=utf-8']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']],
  ...['dm-sans', 'space-grotesk'].map(name => [`/assets/fonts/${name}/${name}.woff2`, [`assets/fonts/${name}/${name}.woff2`, 'font/woff2']]),
  ...['reactor', 'reactor-small'].map(name => [`/assets/${name}.webp`, [`assets/${name}.webp`, 'image/webp']]),
  ['/assets/social-preview.jpg', ['assets/social-preview.jpg', 'image/jpeg']],
  ['/assets/tripsage-home.jpg', ['assets/tripsage-home.jpg', 'image/jpeg']],
  ['/assets/secure-image-home.jpg', ['assets/secure-image-home.jpg', 'image/jpeg']],
  ...['gitam', 'nexturn', 'hpcl', 'hccb'].map(name => [`/assets/${name}-logo.png`, [`assets/${name}-logo.png`, 'image/png']])
]);
const server = createServer(async (req, res) => {
  const item = files.get(new URL(req.url, 'http://localhost').pathname);
  if (!item) { res.writeHead(404); res.end('Not found'); return; }
  try {
    const content = await readFile(new URL(item[0], import.meta.url));
    res.writeHead(200, { 'Content-Type': item[1], 'Cache-Control': 'no-cache' });
    res.end(content);
  } catch { res.writeHead(500); res.end('Unable to load page'); }
});
server.listen(3000, '127.0.0.1', () => console.log('Portfolio ready: http://127.0.0.1:3000'));
