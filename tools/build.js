#!/usr/bin/env node
/* Build a clean, publish-ready copy of the site in dist/ (and dist.zip).
   The site has no compile step: this only copies the files the browser
   needs and leaves out developer files (server, tools, docs, CLAUDE.md…).

   Usage:  node tools/build.js
   Then drag the dist folder (or dist.zip) onto https://app.netlify.com/drop */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist');
const INCLUDE = ['index.html', '404.html', 'README.md', 'netlify.toml', 'css', 'js', 'content'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
let files = 0, bytes = 0;
function copy(src, dest) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const n of fs.readdirSync(src)) if (!n.startsWith('.')) copy(path.join(src, n), path.join(dest, n));
  } else {
    fs.copyFileSync(src, dest);
    files++; bytes += st.size;
  }
}
for (const item of INCLUDE) copy(path.join(ROOT, item), path.join(OUT, item));

// sanity checks: every script in index.html and every lesson file exists
const html = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8');
const missing = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(s => !fs.existsSync(path.join(OUT, s)));
if (missing.length) { console.error('✖ Missing scripts:', missing); process.exit(1); }
const lessons = fs.readdirSync(path.join(OUT, 'content/lessons')).length;
const guides = fs.readdirSync(path.join(OUT, 'content/levels')).length;

let zipNote = '';
try {
  fs.rmSync(path.join(ROOT, 'dist.zip'), { force: true });
  execFileSync('zip', ['-qr', '../dist.zip', '.'], { cwd: OUT });
  zipNote = ' + dist.zip';
} catch (e) { zipNote = ' (zip tool not found — upload the dist folder instead)'; }

console.log(`✔ Built dist/${zipNote}: ${files} files, ${(bytes / 1024 / 1024).toFixed(1)} MB, ${lessons} lessons/projects, ${guides} level guides.`);
