/* KIDOSE: antarmuka. Semua teks masuk lewat textContent; tidak ada innerHTML. */
(function () {
  'use strict';
  const K = globalThis.KIDOSE;
  const E = K.engine;
  const $ = (id) => document.getElementById(id);
  const FIELDS = ['weight', 'years', 'months', 'days'];
  const state = { q: '', cat: 'all', open: new Set(), p: E.patient({}) };

  /* ── Pembantu DOM ── */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false && kid !== '') el.append(kid);
    return el;
  }
  function icon(name) {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    s.setAttribute('class', 'i'); s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(ns, 'use'); u.setAttribute('href', `#i-${name}`);
    s.append(u);
    return s;
  }
  const rateText = (ml) => `${E.fmt(ml, ml < 1 ? 2 : 1)} ml/jam`;

  /* ── Pencarian ── */
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const catName = Object.fromEntries(K.categories.map((c) => [c.id, c.name]));
  const index = K.drugs.map((d) => ({ d, name: norm(d.name), hay: norm([d.name, d.id, ...d.kw, catName[d.cat], ...d.reg.map((r) => r.t)].join(' ')) }));
  function search(q) {
    const words = norm(q).split(/\s+/).filter(Boolean);
    const rank = (x) => (x.name.startsWith(words[0]) ? 0 : x.name.includes(words[0]) ? 1 : x.d.kw.some((k) => norm(k).startsWith(words[0])) ? 2 : 3);
    return index.filter((x) => words.every((w) => x.hay.includes(w))).sort((a, b) => rank(a) - rank(b)).map((x) => x.d);
  }

  /* ── Baris obat ── */
  function headValue(head) {
    if (head.status === 'ok') return [head.inf ? 'rule' : 'ok', head.text];
    if (head.status === 'blocked') return ['stop', 'Tidak untuk pasien ini'];
    if (head.status === 'need-age' && state.p.w !== null) return ['wait', 'Isi usia'];
    if (head.status === 'need-weight' && state.p.age !== null) return ['wait', 'Isi berat'];
    return ['rule', head.rule || head.text || ''];
  }
  function row(drug) {
    const res = E.evalDrug(drug, state.p);
    const [cls, text] = headValue(res.head);
    const open = state.open.has(drug.id);
    const more = drug.reg.length - 1;
    const sub = [res.head.t, res.head.r].filter(Boolean).join(', ') + (more ? ` · ${more} dosis lain` : '');
    const btn = h('button', { type: 'button', class: 'row', 'aria-expanded': String(open), 'aria-controls': `d-${drug.id}`, onclick: () => toggle(drug.id) },
      h('span', { class: 'who' }, h('span', { class: 'name' }, drug.name), ' ', drug.ha && h('span', { class: 'ha' }, 'Risiko tinggi')),
      h('span', { class: `val ${cls}` }, text), icon('chev'), h('span', { class: 'sub' }, sub, res.head.reg.unv && h('span', { class: 'unv' }, ' · Belum terverifikasi')));
    return h('article', { class: 'drug', id: `x-${drug.id}` }, h('h3', {}, btn), open && detail(drug, res));
  }
  function toggle(id) {
    state.open.has(id) ? state.open.delete(id) : state.open.add(id);
    redraw(id);
    document.querySelector(`#x-${id} .row`).focus({ preventScroll: true });
  }
  function redraw(id) {
    const old = $(`x-${id}`);
    if (old) old.replaceWith(row(K.drugs.find((d) => d.id === id)));
  }

  function detail(drug, res) {
    return h('div', { class: 'detail', id: `d-${drug.id}` },
      drug.warn.length > 0 && h('ul', { class: 'warns' }, drug.warn.map((w) => h('li', {}, icon('warn'), h('span', {}, w)))),
      res.regs.map(regimen));
  }
  function regimen(r) {
    const out = [h('h4', { class: 'reg-h' }, r.t, r.r && h('span', {}, `, ${r.r}`))];
    if (r.status === 'ok') out.push(...okBody(r));
    else if (r.status === 'blocked') out.push(h('p', { class: 'state stop' }, icon('stop'), h('span', {}, r.why)));
    else if (r.status !== 'invalid' && !state.p.empty) out.push(h('p', { class: 'state wait' }, r.status === 'need-age' ? 'Isi usia untuk menghitung dosis ini.' : 'Isi berat untuk menghitung dosis ini.'));
    out.push(meta(r));
    return h('section', { class: 'reg' }, out);
  }
  function okBody(r) {
    const out = [h('p', { class: r.inf ? 'dose ref' : 'dose' }, r.text)];
    if (r.f) out.push(h('p', { class: 'freq' }, r.f));
    if (r.dose && r.dose.capped) out.push(h('p', { class: 'caution' }, icon('warn'), h('span', {}, 'Dibatasi dosis maksimum.')));
    if (r.caution) out.push(h('p', { class: 'caution' }, icon('warn'), h('span', {}, r.caution)));
    const facts = [];
    const add = (dt, dd, o = {}) => facts.push(h('div', {}, h('dt', {}, dt), h('dd', { class: o.miss && 'miss' }, dd, o.small && h('small', { class: o.warn && 'w' }, o.small))));
    if (r.span) add('Rentang yang diterima', r.span);
    if (r.dayText) add('Total sehari', r.dayText);
    if (r.rate) add('Kecepatan maksimal', r.rate);
    (r.preps || []).forEach((x) => add(x.label, x.text, { miss: x.miss, small: x.warn, warn: true }));
    (r.rows || []).forEach(([a, b, c]) => add(a, b, { small: c }));
    if (r.maxDay && !r.dayText) add('Batas sehari', `${E.fmt(r.maxDay, 0)} ${r.unit}`);
    if (facts.length) out.push(h('dl', { class: 'facts' }, facts));
    if (r.inf) r.inf.mix.forEach((m) => out.push(h('table', { class: 'rates' },
      h('caption', {}, m.label, ' ', h('small', {}, `(${E.fmt(m.conc, 0)} mcg/ml)`)),
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Dosis'), h('th', { scope: 'col' }, 'Kecepatan pompa'))),
      h('tbody', {}, m.rates.map((x) => h('tr', {}, h('th', { scope: 'row' }, `${E.fmt(x.dose)} ${r.inf.unit}`), h('td', {}, rateText(x.ml))))))));
    return out;
  }
  function meta(r) {
    const out = [];
    if (r.status === 'ok' && r.rule) out.push(h('p', {}, h('b', {}, 'Aturan: '), r.rule));
    (r.n || []).forEach((x) => out.push(h('p', {}, x)));
    if (r.reg.unv) out.push(h('p', { class: 'unv' }, 'Belum terverifikasi: cocokkan dengan formularium Anda sebelum dipakai.'));
    const src = (r.reg.src || []).map((s) => K.source(s)).filter(Boolean);
    if (src.length) out.push(h('p', { class: 'src' }, h('b', {}, 'Sumber: '), src.map((s) => h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.title, icon('out')))));
    const box = [h('div', { class: 'meta' }, out)];
    const rules = r.rules || [];
    if (rules.length > 1 || (r.status !== 'ok' && rules.length)) {
      box.unshift(h('details', { class: 'all', open: r.status !== 'ok' }, h('summary', {}, 'Semua kelompok dosis', icon('chev')),
        h('dl', {}, rules.map((x) => h('div', {}, h('dt', {}, x.who || 'Semua'), h('dd', {}, [x.rule, x.f].filter(Boolean).join('; ')))))));
    }
    return h('div', {}, box);
  }

  /* ── Daftar ── */
  function visible() {
    if (state.q) return search(state.q);
    return state.cat === 'all' ? K.drugs : K.drugs.filter((d) => d.cat === state.cat);
  }
  function render() {
    const drugs = visible();
    const box = $('rows');
    $('count').textContent = state.q && drugs.length ? `${drugs.length} obat cocok` : '';
    if (!drugs.length) {
      box.replaceChildren(h('div', { class: 'empty' }, h('h2', {}, 'Obat tidak ditemukan'),
        h('p', {}, `Tidak ada yang cocok dengan “${state.q}”. Coba nama generik, merek, atau penyakitnya.`),
        h('button', { type: 'button', class: 'btn', onclick: clearSearch }, 'Tampilkan semua obat')));
      return;
    }
    const out = [];
    if (state.q) out.push(h('div', {}, drugs.map(row)));
    else for (const c of K.categories) {
      const mine = drugs.filter((d) => d.cat === c.id);
      if (mine.length) out.push(h('section', { 'aria-labelledby': `c-${c.id}` }, h('h2', { class: 'group', id: `c-${c.id}` }, c.name), h('div', {}, mine.map(row))));
    }
    box.replaceChildren(...out);
  }
  function renderCats() {
    const all = [{ id: 'all', name: 'Semua' }, ...K.categories];
    $('cats').replaceChildren(...all.map((c) => h('button', {
      type: 'button', class: 'cat', 'aria-pressed': String(!state.q && state.cat === c.id), 'data-cat': c.id,
      onclick: () => { state.cat = c.id; setQuery(''); $('q').value = ''; toListTop(); document.querySelector(`[data-cat="${c.id}"]`).focus({ preventScroll: true }); },
    }, c.name, h('span', {}, String(c.id === 'all' ? K.drugs.length : K.drugs.filter((d) => d.cat === c.id).length)))));
  }
  function toListTop() {
    const dock = document.querySelector('.dock');
    const y = document.querySelector('.layout').offsetTop - (getComputedStyle(dock).position === 'sticky' ? dock.offsetHeight : 0);
    if (scrollY > y) scrollTo(0, y);
  }

  /* ── Pasien ── */
  function ageLine(p) {
    const parts = [[p.y, 'tahun'], [p.m, 'bulan'], [p.d, 'hari']].filter(([v]) => v).map(([v, u]) => `${v} ${u}`);
    return parts.length ? parts.join(' ') : 'baru lahir';
  }
  function renderPatient() {
    const p = state.p, lines = [];
    const line = (cls, text, ic) => lines.push(h('span', { class: `line ${cls}` }, ic && icon(ic), h('span', {}, text)));
    for (const f of FIELDS) $(f).setAttribute('aria-invalid', String(Boolean(p.errors[f])));
    if (p.bad) for (const m of Object.values(p.errors)) line('bad', m, 'warn');
    else if (p.empty) line('', 'Isi berat (misalnya 12,5) dan usia. Dosis di daftar berubah menjadi angka untuk pasien ini.');
    else {
      const known = [p.w !== null && `${E.fmt(p.w)} kg`, p.age !== null && ageLine(p)].filter(Boolean).join(', ');
      line('calc', `Dihitung untuk ${known}`);
      if (p.w === null) line('', 'Isi berat untuk menghitung dosis per kg.');
      if (p.age === null) line('', 'Isi usia agar batas usia ikut dicek.');
      const odd = E.plausibility(p);
      if (odd) line('care', odd, 'warn');
    }
    $('patient-msg').replaceChildren(...lines);
  }
  function readPatient() {
    state.p = E.patient(Object.fromEntries(FIELDS.map((f) => [f, $(f).value])));
    renderPatient(); render();
  }

  function setQuery(q) {
    const next = q.trim();
    if (next !== state.q) {
      state.q = next;
      if (next) { const hit = search(next); if (hit.length === 1) state.open.add(hit[0].id); }
    }
    $('q-clear').hidden = !q;
    renderCats(); render();
  }
  function clearSearch() { $('q').value = ''; setQuery(''); $('q').focus(); }

  /* ── Tema: terang sebagai bawaan, diingat per perangkat, tidak mengikuti sistem ── */
  function setTheme(dark) {
    const root = document.documentElement;
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    document.querySelector('meta[name="theme-color"]').content = dark ? '#12151c' : '#ffffff';
    $('theme').querySelector('use').setAttribute('href', dark ? '#i-sun' : '#i-moon');
    $('theme').querySelector('span').textContent = dark ? 'Mode terang' : 'Mode gelap';
  }
  const isDark = () => document.documentElement.dataset.theme === 'dark';
  setTheme(isDark());
  $('theme').addEventListener('click', () => {
    setTheme(!isDark());
    try { localStorage.setItem('kidose_theme', isDark() ? 'dark' : 'light'); } catch { /* mode privat */ }
  });

  /* ── Pasang ── */
  let started = false;
  function start() {
    $('gate').hidden = true; $('app').hidden = false;
    if (started) return;
    started = true;
    $('ver').textContent = K.APP_VERSION;
    renderCats(); renderPatient(); render();
    $('patient').addEventListener('input', readPatient);
    $('patient').addEventListener('submit', (e) => e.preventDefault());
    $('patient').addEventListener('reset', () => setTimeout(() => { state.open.clear(); $('q').value = ''; state.p = E.patient({}); renderPatient(); setQuery(''); scrollTo(0, 0); $('weight').focus(); }));
    $('q').addEventListener('input', () => { setQuery($('q').value); toListTop(); });
    $('q').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('q').blur(); } });
    $('q-clear').addEventListener('click', clearSearch);
    document.addEventListener('keydown', (e) => {
      const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
      if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) { e.preventDefault(); $('q').focus(); }
      if (e.key === 'Escape' && document.activeElement === $('q') && $('q').value) { e.preventDefault(); clearSearch(); }
    });
    offline();
  }

  /* Berkas satu versi disimpan utuh. Versi baru dipakai segera bila belum ada data pasien. */
  function offline() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    const had = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      navigator.serviceWorker.ready.then(() => { $('offline').textContent = '· siap dipakai tanpa internet'; });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!had) return;
      if (state.p.empty && !state.q) location.reload();
      else $('update').hidden = false;
    });
    $('update-go').addEventListener('click', () => location.reload());
  }

  /* ── Gerbang tenaga kesehatan ── */
  const KEY = 'kidose_gated';
  const store = { get: () => { try { return sessionStorage.getItem(KEY); } catch { return null; } }, set: () => { try { sessionStorage.setItem(KEY, 'true'); } catch { /* mode privat */ } } };
  if (store.get() === 'true') start();
  else $('gate').hidden = false;
  $('gate-ok').addEventListener('change', () => { $('gate-err').textContent = ''; });
  $('gate-in').addEventListener('click', () => {
    if (!$('gate-ok').checked) { $('gate-err').textContent = 'Centang pernyataan di atas untuk melanjutkan.'; $('gate-ok').focus(); return; }
    store.set(); start(); scrollTo(0, 0); $('weight').focus();
  });
  $('gate-no').addEventListener('click', () => { $('gate-ask').hidden = true; $('gate-refused').hidden = false; $('gate-refused').querySelector('h1').focus(); });
  $('gate-back').addEventListener('click', () => { $('gate-refused').hidden = true; $('gate-ask').hidden = false; $('gate-ok').focus(); });
})();
