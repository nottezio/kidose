'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { K } = require('./load.js');
const E = K.engine;
const P = (w, months) => E.patient({ weight: String(w).replace('.', ','), years: months === null ? '' : String(Math.floor(months / 12)), months: months === null ? '' : String(Math.floor(months % 12)), days: months === null || months >= 1 ? '' : String(Math.round(months * 30.4375)) });

const WEIGHTS = [0.8, 1.4, 2, 2.9, 3.5, 4.9, 5, 6, 7.4, 8, 9.9, 10, 12.5, 15, 16.9, 20, 23, 25, 29.9, 30, 34, 40, 49, 50, 60, 80, 110];
const AGES = [null, 0, 0.1, 0.3, 0.9, 1, 1.5, 2, 3, 5, 6, 9, 11, 12, 18, 24, 35, 48, 60, 71, 72, 100, 119, 120, 143, 144, 156, 168, 180, 192, 204, 216];
function each(fn) {
  for (const d of K.drugs) for (const reg of d.reg) for (const w of WEIGHTS) for (const a of AGES) {
    const p = P(w, a);
    fn(E.evalRegimen(d, reg, p), d, reg, p, `${d.id} / ${reg.t} ${reg.r} @ ${w} kg, ${a} bln`);
  }
}
const num = (s) => Number(s.replace(/\u202f/g, '').replace(',', '.'));

test('id unik, kategori sah, dan semua obat lama masih bisa ditemukan', () => {
  const ids = K.drugs.map((d) => d.id);
  assert.equal(new Set(ids).size, ids.length);
  const cats = new Set(K.categories.map((c) => c.id));
  for (const d of K.drugs) assert.ok(cats.has(d.cat), d.id);
  const old = 'paracetamol ibuprofen ketorolac tramadol morphine diazepam fenitoin midazolam phenobarbital levetiracetam ampiGenta ceftriCefota amoxClav cefixime azithromycin cotrimoxazole metronidazole meropenem vancomycin clindamycin rumatan resusitasi diareDehidrasi nebulisasi ambroxol montelukast dexamethasone methylpred ondansetron domperidone cetirizine ctm ranitidine omeprazole sucralfate epinephrine atropine ketamine dopamine dobutamine adenosine sodiumBicarbonat calciumGluconat dextrose naloxone magnesiumSulfate fluconazole nystatin acyclovir albendazole mebendazole pyrantelPamoate furosemide spironolactone captopril propranolol digoxin vitaminA ironSulfate vitaminD folicAcid'.split(' ');
  for (const o of old) assert.ok(K.drugs.some((d) => d.id === o || d.kw.includes(o)), `hilang: ${o}`);
});
test('setiap regimen punya sumber yang bisa dibuka, atau ditandai belum terverifikasi', () => {
  for (const d of K.drugs) for (const r of d.reg) {
    if (r.unv) continue;
    assert.ok(r.src && r.src.length, `${d.id} / ${r.t}: tanpa sumber`);
    for (const s of r.src) assert.ok(K.source(s) && /^https:/.test(K.source(s).url), `${d.id}: sumber tidak dikenal "${s}"`);
  }
});
test('band usia dan berat tidak tumpang tindih', () => {
  for (const d of K.drugs) for (const r of d.reg) {
    const b = E.bandsOf(d, r);
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
      const hit = (x, y) => Math.max(x[0], y[0]) < Math.min(x[1], y[1]) - 1e-9;
      assert.ok(!(hit(b[i].a, b[j].a) && hit(b[i].w, b[j].w)), `${d.id} / ${r.t}: band ${i} dan ${j}`);
    }
  }
});
test('sapuan semua berat × usia: tidak ada rentang terbalik, NaN, atau angka di atas batas', () => {
  let ok = 0;
  each((r, d, reg, p, id) => {
    assert.ok(['ok', 'need-age', 'need-weight', 'blocked'].includes(r.status), id);
    if (r.status !== 'ok') return;
    ok++;
    assert.ok(r.text && !/NaN|undefined|Infinity/.test(JSON.stringify([r.text, r.rows, r.preps, r.rule])), id);
    if (!r.dose) return;
    const { lo, hi } = r.dose, b = r.band;
    assert.ok(lo > 0 && lo <= hi + 1e-9, `${id}: ${lo}–${hi}`);
    if (b.max) assert.ok(hi <= b.max + 1e-9, `${id}: ${hi} > maks ${b.max}`);
    if (b.fix === undefined && r.maxDay) assert.ok(hi * (b.per === 'day' ? b.div : b.x ? b.x[0] : 1) <= r.maxDay + 1e-6, `${id}: melewati batas harian`);
  });
  assert.ok(ok > 20000, `hanya ${ok} kombinasi terhitung`);
});
test('volume dan tablet yang ditampilkan tidak pernah melampaui maksimum per kali', () => {
  each((r, d, reg, p, id) => {
    if (r.status !== 'ok' || !r.preps) return;
    r.preps.forEach((x, i) => {
      const pr = r.band.prep[i];
      if (pr.k !== 'liq' || !r.band.max || r.dose.exact) return;
      const v = num(x.text.replace(' ml', '').split('–').pop());
      assert.ok((v * pr.mg) / pr.ml <= r.band.max * 1.0001, `${id}: ${x.text} dari ${pr.l}`);
    });
  });
});
test('volume sirup dan injeksi menyimpang ≤ 6% dari dosis (kecuali < 0,1 ml yang diberi peringatan)', () => {
  each((r, d, reg, p, id) => {
    if (r.status !== 'ok' || !r.preps) return;
    r.preps.forEach((x, i) => {
      const pr = r.band.prep[i];
      if (pr.k !== 'liq' || x.warn) return;
      const v = (num(x.text.replace(' ml', '').split('–').pop()) * pr.mg) / pr.ml;
      assert.ok(Math.abs(v - r.dose.hi) / r.dose.hi < 0.06, `${id}: ${x.text} = ${v}, dosis ${r.dose.hi}`);
    });
  });
});
test('neonatus hanya mendapat angka bila regimen memang punya band neonatus', () => {
  for (const d of K.drugs) for (const r of d.reg) {
    const has = E.bandsOf(d, r).some((b) => b.a[0] < 0.3);
    const res = E.evalRegimen(d, r, P(3, 0.3));
    if (!has) assert.notEqual(res.status, 'ok', `${d.id} / ${r.t}`);
  }
});
test('nomor versi hanya ada di version.js', () => {
  const fs = require('node:fs'), path = require('node:path');
  const { root } = require('./load.js');
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.name.startsWith('.') || f.name === 'node_modules' ? [] : f.isDirectory() ? walk(path.join(dir, f.name)) : [path.join(dir, f.name)]));
  assert.match(K.APP_VERSION, /^\d{4}-\d{2}-\d{2}\.\d+$/);
  assert.equal(K.CACHE_NAME, `kidose-${K.APP_VERSION}`);
  for (const f of walk(root)) {
    if (!/\.(js|html|css|webmanifest)$/.test(f) || f.endsWith('version.js')) continue;
    assert.ok(!/20\d\d-\d\d-\d\d\.\d|KIDOSE v\d|v2\.0/.test(fs.readFileSync(f, 'utf8').replace(/v2\\\.0/, '')) || f.endsWith('data.test.js'), f);
  }
});

/* ── Regresi: satu tes per kesalahan yang ditemukan pada versi lama ── */
const get = (id, t, w, m) => { const d = K.drugs.find((x) => x.id === id); const r = d.reg.find((x) => (x.t + ' ' + x.r).includes(t)); assert.ok(r, `${id}/${t}`); return E.evalRegimen(d, r, P(w, m)); };
test('croup: epinefrin nebul 0,5 mg/kg (dulu 0,05 ml/kg, kurang 10×)', () => { assert.equal(get('epinephrine', 'Croup', 10, 24).preps[0].text, '5 ml'); assert.equal(get('epinephrine', 'Croup', 7, 10).dose.hi, 3.5); assert.equal(get('epinephrine', 'Croup', 30, 100).dose.hi, 5); });
test('infus morfin dalam mcg/kg/jam dan ml/jam yang benar (dulu salah satuan)', () => { const r = get('morphine', 'Infus', 20, 72); assert.equal(r.inf.hi, 40); assert.equal(r.inf.mix[0].rates[0].ml, 1); });
test('vitamin A campak: dosis yang sama hari 1 dan 2 (dulu digandakan)', () => { assert.equal(get('vitaminA', 'Campak', 9, 9).dose.hi, 100000); assert.equal(get('vitaminA', 'Campak', 12, 30).dose.hi, 200000); });
test('rentang tidak terbalik pada BB besar', () => { for (const id of ['vancomycin', 'metronidazole', 'meropenem', 'propranolol', 'fenitoin', 'phenobarbital', 'diazepam', 'morphine']) for (const r of K.drugs.find((d) => d.id === id).reg) { const x = E.evalRegimen({ id }, r, P(75, 200)); if (x.dose) assert.ok(x.dose.lo <= x.dose.hi, id); } });
test('batas dewasa berlaku', () => { for (const [id, t, max] of [['paracetamol', 'Demam', 1000], ['ibuprofen', 'Demam', 400], ['ceftriaxone', 'Meningitis', 4000], ['dexamethasone', 'Croup', 16], ['clindamycin', 'PO', 600], ['midazolam', 'bukal', 10], ['ondansetron', 'IV', 4]]) assert.ok(get(id, t, 80, 200).dose.hi <= max, id); });
test('tramadol dan kodein diblokir < 12 tahun', () => { assert.equal(get('tramadol', 'Nyeri', 30, 120).status, 'blocked'); assert.equal(get('codeine', 'Nyeri', 30, 120).status, 'blocked'); });
test('rehidrasi oral Rencana B selama 4 jam, Rencana C menurut usia', () => { assert.equal(get('diareDehidrasi', 'Rencana B', 10, 18).text, '750 ml dalam 4 jam'); assert.match(get('diareDehidrasi', 'Rencana C', 8, 8).rows[0][1], /240 ml dalam 1 jam/); assert.match(get('diareDehidrasi', 'Rencana C', 12, 24).rows[0][1], /360 ml dalam 30 menit/); });
test('digitalisasi digoksin: volume per tahap, bukan total sekaligus', () => { const r = get('digoxin', 'dosis total PO', 12, 24); assert.equal(r.preps.length, 0); assert.match(r.rows[0][2], /^3,6–5,4 ml/); assert.match(r.rows[1][2], /^1,8–2,7 ml/); });
test('KCl oral ditampilkan per kali; tablet dosis tunggal satu angka; Rencana B dibatasi', () => { assert.equal(get('kclOral', 'Hipokalemia', 12, 24).text, '12 mmol'); assert.equal(get('folicAcid', 'folat', 12, 24).preps[1].text, '1 tablet'); assert.equal(get('folicAcid', 'folat', 12, 24).preps[0].text, '5 tablet'); assert.match(get('diareDehidrasi', 'Rencana B', 80, 200).text, /^4000 ml/); });
test('berat tidak sah: baris kembali ke aturan, bukan kosong', () => { const r = E.evalDrug(K.drugs[0], E.patient({ weight: '999' })); assert.equal(r.head.status, 'invalid'); assert.ok(r.head.rule); });
test('montelukast 5 mg sampai 14 tahun', () => { assert.equal(get('montelukast', 'Asma', 45, 14 * 12).dose.hi, 5); assert.equal(get('montelukast', 'Asma', 55, 15 * 12).dose.hi, 10); });
test('hipoglikemia D10 2 ml/kg', () => assert.equal(get('dextrose', 'Gula', 12, 24).text, '24 ml'));
test('rumatan 4-2-1 cocok dengan tabel MSF', () => { for (const [w, ml] of [[8, 32], [12, 44], [25, 65]]) assert.equal(K.maintenance(w), ml); });
test('KDT, DHP, dan oseltamivir jatuh di band yang benar di tepi', () => { assert.equal(get('kdtTB', 'intensif', 7.9, 12).text, '1 tablet'); assert.equal(get('kdtTB', 'intensif', 8, 12).text, '2 tablet'); assert.equal(get('dhp', 'Malaria', 5, 6).text, '⅓ tablet'); assert.equal(get('dhp', 'Malaria', 17, 60).text, '1 tablet'); assert.equal(get('dhp', 'Malaria', 17.5, 60).text, '1½ tablet'); assert.equal(get('oseltamivir', 'Influenza', 15, 36).dose.hi, 30); assert.equal(get('oseltamivir', 'Influenza', 15.5, 36).dose.hi, 45); });
