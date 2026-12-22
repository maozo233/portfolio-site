import { renderProfile } from './profile.mjs';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, realpath, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const root = await realpath(new URL('../site/', import.meta.url));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const profileFile = new URL('../.env.portfolio.json', import.meta.url);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2'
};

createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400);
    response.end();
    return;
  }
  if (pathname.includes('\0')) {
    response.writeHead(400);
    response.end();
    return;
  }
  try {
    const pathnameWithIndex = pathname === '/' ? '/index.html' : pathname;
    const file = await realpath(resolve(root, '.' + pathnameWithIndex));
    if (!file.startsWith(root + sep)) {
      response.writeHead(403);
      response.end();
      return;
    }

    const contentType = types[extname(file)] || 'application/octet-stream';
    if (file === resolve(root, 'index.html')) {
      const data = renderProfile(await readFile(file, 'utf8'), await readFile(profileFile, 'utf8').then(JSON.parse).catch(() => null));
      response.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
        'Accept-Ranges': 'bytes'
      });
      response.end(request.method === 'HEAD' ? undefined : data);
      return;
    }

    const { size } = await stat(file);
    const range = request.headers.range;
    const match = typeof range === 'string' ? /^bytes=(\d*)-(\d*)$/.exec(range) : null;
    if (match) {
      const [, startText, endText] = match;
      const start = startText === '' && endText !== '' ? Math.max(size - Number(endText), 0) : Number(startText);
      const end = endText === '' ? size - 1 : Math.min(Number(endText), size - 1);
      if (size === 0 || Number.isNaN(start) || Number.isNaN(end) || start > end || start >= size) {
        response.writeHead(416, { 'Content-Range': `bytes */${size}` });
        response.end();
        return;
      }
      response.writeHead(206, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
        'Accept-Ranges': 'bytes',
        'Content-Range': `bytes ${start}-${end}/${size}`,
        'Content-Length': String(end - start + 1)
      });
      if (request.method === 'HEAD') response.end();
      else createReadStream(file, { start, end }).pipe(response);
      return;
    }

    response.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
      'Accept-Ranges': 'bytes',
      'Content-Length': String(size)
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).pipe(response);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
}).listen(port, host, () => console.log(`Portfolio preview: http://${host === '0.0.0.0' ? 'localhost' : host}:${port}`));
