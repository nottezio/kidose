/* Kerangka data obat: kategori, daftar K.drugs, dan singkatan sediaan.
 * Bentuk regimen dijelaskan di js/engine.js. Setiap regimen wajib punya `src`,
 * atau `unv: true` bila angkanya belum dicocokkan ke sumber primer.
 * Kekuatan sediaan adalah yang lazim di Indonesia; label produk tetap menjadi acuan. */
(function (root) {
  'use strict';
  const K = (root.KIDOSE = root.KIDOSE || {});
  K.categories = [
    { id: 'darurat', name: 'Emergensi' },
    { id: 'nyeri', name: 'Demam & nyeri' },
    { id: 'saraf', name: 'Kejang & sedasi' },
    { id: 'antibiotik', name: 'Antibiotik' },
    { id: 'tbmalaria', name: 'TB & malaria' },
    { id: 'cairan', name: 'Cairan & elektrolit' },
    { id: 'napas', name: 'Napas' },
    { id: 'steroid', name: 'Kortikosteroid' },
    { id: 'alergi', name: 'Antihistamin' },
    { id: 'cerna', name: 'Saluran cerna' },
    { id: 'jamur', name: 'Jamur, parasit, virus' },
    { id: 'jantung', name: 'Jantung & diuretik' },
    { id: 'nutrisi', name: 'Vitamin, darah, hormon' },
  ];
  K.drugs = [];
  K.add = (cat, list) => list.forEach((d) => K.drugs.push({ cat, kw: [], warn: [], ...d }));

  const n = (v) => String(v).replace('.', ',');
  K.prep = {
    syr: (mg, ml = 5, l) => ({ k: 'liq', mg, ml, l: l || `Sirup ${n(mg)} mg/${n(ml)} ml` }),
    drop: (mg, ml = 1) => ({ k: 'liq', mg, ml, l: `Drops ${n(mg)} mg/${n(ml)} ml` }),
    inj: (mg, ml = 1, l) => ({ k: 'liq', mg, ml, l: l || `Injeksi ${n(mg)} mg/${ml === 1 ? '' : n(ml) + ' '}ml` }),
    liq: (l, amount, ml = 1) => ({ k: 'liq', l, mg: amount, ml }),
    tab: (mg, s = 2) => ({ k: 'tab', mg, s }),
    cap: (mg) => ({ k: 'cap', mg }),
    vial: (mg) => ({ k: 'vial', mg }),
    sup: (sizes, l) => ({ k: 'sup', sizes, l }),
  };
  K.Y = 12;
  K.INF = Infinity;
})(typeof self !== 'undefined' ? self : globalThis);
