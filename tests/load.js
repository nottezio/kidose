'use strict';
/* Memuat skrip klasik (tanpa modul) ke satu konteks, persis urutan index.html. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).filter((s) => s !== 'js/app.js');

const ctx = vm.createContext({ console });
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s });

/* Objek dari konteks vm memiliki prototipe berbeda; samakan supaya deepEqual strict bekerja. */
const K = vm.runInContext('KIDOSE', ctx);
module.exports = { K, root, scripts };
