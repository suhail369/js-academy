#!/usr/bin/env node
/* =====================================================================
   JS Academy — optional zero-dependency server
   - Serves the website (so it can be opened from other devices on your
     home Wi-Fi, e.g. http://192.168.1.20:8080)
   - Stores progress in server/data/state.json and merges updates from
     every device (GET/PUT /api/state), so both students and the teacher
     see the same progress on any device.

   Usage:   node server/server.js [port]
   Options (environment variables):
     PORT=8080          port to listen on
     HOST=0.0.0.0       use 127.0.0.1 to allow this computer only
     SYNC_KEY=secret    require this key (set the same key in Settings → Sync)
   ===================================================================== */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { mergeState } = require('../js/core/merge.js');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'state.json');
const PORT = Number(process.argv[2] || process.env.PORT || 8080);
const HOST = process.env.HOST || '0.0.0.0';
const SYNC_KEY = process.env.SYNC_KEY || '';
const MAX_BODY = 5 * 1024 * 1024;

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2'
};

function readState() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch (e) { return null; }
}
function writeState(state) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(state));
  fs.renameSync(tmp, DATA_FILE); // atomic replace
}
function send(res, code, body, type) {
  res.writeHead(code, { 'Content-Type': type || 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
}

function handleApi(req, res) {
  if (SYNC_KEY && req.headers['x-sync-key'] !== SYNC_KEY) return send(res, 401, JSON.stringify({ error: 'bad sync key' }));
  if (req.method === 'GET') return send(res, 200, JSON.stringify(readState() || {}));
  if (req.method === 'PUT' || req.method === 'POST') {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { send(res, 413, JSON.stringify({ error: 'too large' })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      if (res.writableEnded) return;
      let incoming;
      try { incoming = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { return send(res, 400, JSON.stringify({ error: 'invalid JSON' })); }
      if (!incoming || typeof incoming !== 'object' || typeof incoming.progress !== 'object') return send(res, 400, JSON.stringify({ error: 'not a JS Academy state' }));
      const merged = mergeState(readState(), incoming);
      // never store one device's local preferences as shared state
      if (merged.settings) { delete merged.settings.syncKey; }
      delete merged.active;
      try { writeState(merged); } catch (e) { return send(res, 500, JSON.stringify({ error: 'could not save' })); }
      send(res, 200, JSON.stringify(merged));
    });
    return;
  }
  send(res, 405, JSON.stringify({ error: 'method not allowed' }));
}

function handleStatic(req, res) {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (e) { return send(res, 400, 'Bad request', 'text/plain'); }
  if (urlPath === '/') urlPath = '/index.html';
  const file = path.normalize(path.join(ROOT, urlPath));
  // block path traversal and private folders
  const rel = path.relative(ROOT, file);
  if (rel.startsWith('..') || path.isAbsolute(rel) || /^(server|tools|\.git)([\\/]|$)/.test(rel) || path.basename(file).startsWith('.')) {
    return send(res, 404, 'Not found', 'text/plain');
  }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, 'Not found', 'text/plain');
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  if (req.url.split('?')[0] === '/api/state') return handleApi(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed', 'text/plain');
  handleStatic(req, res);
});

server.listen(PORT, HOST, () => {
  console.log('\n  JS Academy is running!\n');
  console.log('  On this computer:   http://localhost:' + PORT);
  if (HOST === '0.0.0.0') {
    Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === 'IPv4' && !i.internal)
      .forEach((i) => console.log('  On your home Wi-Fi: http://' + i.address + ':' + PORT));
  }
  console.log('\n  Progress file: ' + DATA_FILE);
  console.log(SYNC_KEY ? '  Sync key required (set it in Settings → Sync).' : '  Tip: set SYNC_KEY=yourword to require a key for syncing.');
  console.log('  Press Ctrl+C to stop.\n');
});
