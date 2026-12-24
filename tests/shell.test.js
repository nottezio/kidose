'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const { root } = require('./load.js');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('service worker menyimpan semua berkas yang dimuat halaman, dan semuanya ada', () => {
  const files = [...read('sw.js').match(/const FILES = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const used = [...read('index.html').matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]);
  used.push(...JSON.parse(read('manifest.webmanifest')).icons.map((i) => i.src));
  for (const f of used) assert.ok(files.includes(f), `tidak di-cache: ${f}`);
  for (const f of files) assert.ok(f === './' || fs.existsSync(path.join(root, f)), `tidak ada: ${f}`);
});
test('tidak ada permintaan ke pihak ketiga dan tidak ada innerHTML', () => {
  assert.ok(!/<(?:script|link|img)[^>]+https?:/.test(read('index.html')));
  assert.ok(!/@import|url\(['"]?https?:/.test(read('css/app.css')));
  assert.ok(!/\.innerHTML|insertAdjacentHTML/.test(read('js/app.js')));
});
