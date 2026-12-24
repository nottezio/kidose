'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { K } = require('./load.js');
const E = K.engine;

const P = (w, y, m, d) => E.patient({ weight: w ?? '', years: y ?? '', months: m ?? '', days: d ?? '' });
const drug = (reg, extra = {}) => ({ id: 'x', name: 'X', reg: [].concat(reg), ...extra });
const one = (reg, p, extra) => E.evalDrug(drug(reg, extra), p).regs[0];

/* ── Masukan pasien ── */
test('koma dan titik desimal sama-sama diterima', () => {
  assert.equal(P('12,5').w, 12.5);
  assert.equal(P('12.5').w, 12.5);
  assert.equal(P(' 8 ').w, 8);
});
test('masukan rusak menghasilkan pesan, bukan angka', () => {
  for (const bad of ['abc', '1.234,5', '12kg', '-4', '0', '900', '1e1']) {
    const p = P(bad);
    assert.equal(p.w, null, bad);
    assert.ok(p.errors.weight, bad);
  }
});
test('usia 0 adalah usia yang sah; usia kosong berarti tidak diketahui', () => {
  assert.equal(P('3', '0').age, 0);
  assert.equal(P('3', '', '0').age, 0);
  assert.equal(P('3').age, null);
  assert.equal(P('12', '2', '6').age, 30);
  assert.ok(Math.abs(P('3', '', '', '10').age - 10 / 30.4375) < 1e-9);
});
test('usia di luar 0–18 tahun ditolak', () => {
  assert.ok(P('60', '19').errors.years);
  assert.equal(P('60', '19').age, null);
  assert.equal(P('60', '18').errors.years, undefined);
});
test('salah satu isian tidak sah memblokir seluruh perhitungan', () => {
  const r = one({ t: 'PO', lo: 10, hi: 15 }, P('12', '2', '40'));
  assert.equal(r.status, 'invalid');
});

/* ── Rentang & batas ── */
test('batas maksimal berlaku untuk ujung bawah dan atas', () => {
  const r = one({ t: 'PO', lo: 10, hi: 15, max: 500 }, P('80', '15'));
  assert.deepEqual([r.dose.lo, r.dose.hi, r.dose.capped], [500, 500, true]);
});
test('dosis per hari dibagi, dan batas harian ikut membatasi per kali', () => {
  const r = one({ t: 'PO', per: 'day', lo: 30, hi: 50, div: 4, maxDay: 2000 }, P('20', '5'));
  assert.deepEqual([r.day.lo, r.day.hi], [600, 1000]);
  assert.deepEqual([r.dose.lo, r.dose.hi], [150, 250]);
  const big = one({ t: 'PO', per: 'day', lo: 30, hi: 50, div: 4, maxDay: 2000 }, P('70', '16'));
  assert.deepEqual([big.dose.lo, big.dose.hi], [500, 500]);
});
test('batas harian per kg diterapkan pada dosis per kali', () => {
  const r = one({ t: 'PO', lo: 10, hi: 20, x: [4, 4], maxDayKg: 60 }, P('10', '2'));
  assert.equal(r.dose.hi, 150);
  assert.equal(r.maxDay, 600);
});

/* ── Usia ── */
test('tanpa aturan neonatus, neonatus tidak mendapat angka', () => {
  const r = one({ t: 'PO', lo: 10, hi: 15 }, P('3', '0', '0', '10'));
  assert.equal(r.status, 'blocked');
  assert.match(r.why, /neonatus/);
  assert.equal(r.dose, undefined);
});
test('di bawah usia minimum: angka disembunyikan, alasan ditampilkan', () => {
  const r = one({ t: 'PO', lo: 1, hi: 2, a: [144, Infinity] }, P('20', '6'));
  assert.equal(r.status, 'blocked');
  assert.match(r.why, /12 tahun/);
});
test('kelompok usia berbeda membutuhkan usia', () => {
  const reg = { t: 'IV', bands: [{ a: [1, 72], lo: 1, hi: 1 }, { a: [72, Infinity], lo: 2, hi: 2 }] };
  assert.equal(one(reg, P('10')).status, 'need-age');
  assert.equal(one(reg, P('10', '2')).dose.lo, 10);
  assert.equal(one(reg, P('30', '6')).dose.lo, 60);
});
test('berat < 5 kg tanpa usia tidak dihitung karena mungkin neonatus', () => {
  assert.equal(one({ t: 'PO', lo: 10, hi: 15 }, P('3,2')).status, 'need-age');
});
test('regimen untuk semua usia tetap jalan tanpa usia', () => {
  assert.equal(one({ t: 'IV', a: [0, Infinity], lo: 0.01, hi: 0.01 }, P('3,2')).status, 'ok');
});
test('dosis tetap berbasis usia tidak membutuhkan berat', () => {
  const r = one({ t: 'PO', a: [72, 180], fix: 5 }, P('', '8'));
  assert.equal(r.status, 'ok');
  assert.equal(r.dose.lo, 5);
});
test('band berat: batas bawah inklusif, batas atas eksklusif', () => {
  const reg = { t: 'PO', bands: [{ w: [5, 8], fix: 1 }, { w: [8, 12], fix: 2 }] };
  assert.equal(one(reg, P('8', '1')).dose.lo, 2);
  assert.equal(one(reg, P('7,9', '1')).dose.lo, 1);
  assert.equal(one(reg, P('4', '0', '4')).status, 'blocked');
  assert.equal(one(reg, P('12', '2')).status, 'blocked');
});

/* ── Format angka ── */
test('angka gaya Indonesia tanpa ambiguitas ribuan', () => {
  assert.equal(E.fmt(12.5), '12,5');
  assert.equal(E.fmt(0.05), '0,05');
  assert.equal(E.fmt(5), '5');
  assert.equal(E.fmt(1000), '1000');
  assert.equal(E.fmt(200000), '200\u202f000');
});

/* ── Sediaan ── */
test('volume sirup dari kekuatan sediaan', () => {
  const r = one({ t: 'PO', lo: 10, hi: 15, prep: [{ k: 'liq', mg: 120, ml: 5 }] }, P('12', '2'));
  assert.equal(r.preps[0].text, '5–7,5 ml');
});
test('volume yang ditampilkan tidak pernah melampaui dosis maksimal', () => {
  const r = one({ t: 'IV', lo: 1, hi: 1, max: 10, prep: [{ k: 'liq', mg: 3, ml: 1 }] }, P('30', '9'));
  assert.ok(E.parse(r.preps[0].text.replace(' ml', '')) * 3 <= 10);
});
test('volume < 0,1 ml diberi peringatan pengenceran', () => {
  const r = one({ t: 'IV', a: [0, Infinity], lo: 0.05, hi: 0.05, prep: [{ k: 'liq', mg: 10, ml: 1 }] }, P('5', '1'));
  assert.match(r.preps[0].warn, /encerkan/i);
});
test('tablet hanya diusulkan bila pecahannya jatuh di dalam rentang', () => {
  const reg = { t: 'PO', lo: 10, hi: 15, max: 1000, prep: [{ k: 'tab', mg: 500, s: 2 }] };
  assert.equal(one(reg, P('20', '6')).preps[0].text, '½ tablet');
  assert.match(one(reg, P('10', '1')).preps[0].text, /tidak pas/i);
  assert.equal(one(reg, P('40', '12')).preps[0].text, '1 tablet');
});
test('kapsul tidak dibelah', () => {
  const reg = { t: 'PO', lo: 10, hi: 10, prep: [{ k: 'cap', mg: 300 }] };
  assert.match(one(reg, P('15', '4')).preps[0].text, /tidak pas/i);
  assert.equal(one(reg, P('30', '9')).preps[0].text, '1 kapsul');
});

/* ── Infus ── */
test('laju infus mcg/kg/menit → ml/jam', () => {
  const inf = { t: 'Infus', a: [0, Infinity], inf: { u: 'mcg/kg/menit', lo: 0.05, hi: 1, steps: [0.1], mix: [{ l: '2 mg/40 ml', mg: 2, ml: 40 }] } };
  const r = one(inf, P('10', '1'));
  assert.equal(r.inf.mix[0].rates[0].ml, 1.2);
});
test('rule of six: 6×BB mg dalam 100 ml → 1 ml/jam = 1 mcg/kg/menit', () => {
  const inf = { t: 'Infus', a: [0, Infinity], inf: { u: 'mcg/kg/menit', lo: 2, hi: 20, steps: [5], mix: [{ l: '', mgKg: 6, ml: 100 }] } };
  for (const w of ['4', '12,5', '40']) assert.ok(Math.abs(one(inf, P(w, '1')).inf.mix[0].rates[0].ml - 5) < 1e-9);
});

/* ── Kewajaran berat ── */
test('berat yang tidak lazim untuk usianya memunculkan peringatan di semua kelompok usia', () => {
  assert.ok(E.plausibility(P('30', '0', '2')));
  assert.ok(E.plausibility(P('2', '1')));
  assert.ok(E.plausibility(P('120', '4')));
  for (const [w, y, m] of [['3,3', '0', '0'], ['6', '0', '4'], ['10', '1'], ['14', '3'], ['25', '8'], ['45', '13']])
    assert.equal(E.plausibility(P(w, y, m)), null, `${w} kg ${y}y${m || 0}m`);
});

/* ── Kepala baris ── */
test('ringkasan memakai regimen pertama yang bisa dipakai pasien ini', () => {
  const d = drug([{ t: 'A', a: [144, Infinity], fix: 10 }, { t: 'B', lo: 1, hi: 1 }]);
  const r = E.evalDrug(d, P('10', '1'));
  assert.equal(r.head.t, 'B');
  assert.equal(r.head.status, 'ok');
});
test('tanpa berat, ringkasan menampilkan aturan dosis', () => {
  const r = one({ t: 'PO', lo: 10, hi: 15, max: 1000 }, P());
  assert.equal(r.status, 'need-weight');
  assert.equal(r.rule, '10–15 mg/kg/kali, maks 1000 mg/kali');
});
