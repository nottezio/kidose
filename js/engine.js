/* KIDOSE — mesin hitung dosis.
 *
 * Murni: tidak menyentuh DOM, tidak tahu apa pun tentang obat tertentu.
 * Data obat ada di js/drugs/*.js. Semua batas (maks/kali, maks/hari, usia, berat)
 * ditegakkan di sini supaya tidak ada obat yang bisa "lupa" dibatasi.
 *
 * Bentuk regimen:
 *   { t, r?, ind?, bands?: [band], ...band }
 * Bentuk band:
 *   a: [usiaMin, usiaMaks)  bulan   (default [minAge obat ?? 1, ∞) → neonatus tidak otomatis ikut)
 *   w: [bbMin, bbMaks)      kg      (default semua)
 *   lo, hi        dosis per kgBB; per: 'dose' (default) | 'day' dengan div
 *   fix           dosis tetap: angka atau [lo, hi]
 *   tgt           dosis sasaran per kgBB di dalam lo–hi
 *   max, maxDay   batas mutlak per kali / per hari; maxDayKg batas per kgBB/hari
 *   x: [min,maks] kali pemberian per hari
 *   unk           teks: band ini dipakai (dengan peringatan ini) bila usia belum diisi — hanya untuk emergensi
 *   wl            label kelompok berat, bila batas sumber memakai "≤"
 *   u             satuan (default mg)
 *   f, n          teks frekuensi, catatan
 *   prep          daftar sediaan
 *   split         [[label, pecahan]] bila dosis total diberikan bertahap; volume ditampilkan per tahap, bukan total
 *   inf           infus kontinu { u, lo, hi, steps, mix }
 *   rows(p)       perhitungan khusus (cairan) → { head, rows: [[label, nilai, catatan?]] }; need: ['w','age']
 *   text          instruksi tanpa angka
 */
(function (root) {
  'use strict';
  const K = (root.KIDOSE = root.KIDOSE || {});
  const DAYS_PER_MONTH = 30.4375;
  const EPS = 1e-9;
  const INF = Infinity;

  /* ── Angka ─────────────────────────────────────────── */
  function parse(raw) {
    const s = String(raw ?? '').trim();
    if (s === '') return null;
    if (!/^\d+(?:[.,]\d+)?$/.test(s)) return NaN;
    return Number(s.replace(',', '.'));
  }
  function fmt(n, dec = 3) {
    const r = Number((Math.round((n + EPS) * 10 ** dec) / 10 ** dec).toFixed(dec));
    let [i, d] = String(r).split('.');
    if (i.length > 4) i = i.replace(/\B(?=(\d{3})+$)/g, '\u202f');
    return d ? `${i},${d}` : i;
  }
  const doseDec = (n) => (n < 0.1 ? 3 : n < 1 ? 2 : n < 20 ? 1 : 0);
  const volDec = (n) => (n < 0.1 ? 3 : n < 1 ? 2 : n < 20 ? 1 : 0);
  const near = (n, d) => Math.round((n + EPS) * 10 ** d) / 10 ** d;
  const floor = (n, d) => Math.floor(n * 10 ** d + 1e-6) / 10 ** d;

  function range(lo, hi, unit, exact) {
    const show = (v, e) => (e ? fmt(v, 3) : fmt(v, doseDec(v)));
    const a = show(lo, exact), b = show(hi, exact);
    return `${a === b ? a : `${a}–${b}`}${unit ? ` ${unit}` : ''}`;
  }

  /* ── Pasien ────────────────────────────────────────── */
  function patient(input) {
    const errors = {};
    const w = parse(input.weight);
    if (w !== null && !(w >= 0.4 && w <= 150)) errors.weight = Number.isNaN(w) ? 'Tulis angka saja, misalnya 12,5' : 'Berat harus 0,4–150 kg';
    const part = (key, max, msg) => {
      const v = parse(input[key]);
      if (v === null) return null;
      if (!Number.isInteger(v) || v > max) { errors[key] = msg; return null; }
      return v;
    };
    const y = part('years', 18, 'Tahun harus 0–18');
    const m = part('months', 23, 'Bulan harus 0–23');
    const d = part('days', 31, 'Hari harus 0–31');
    const hasAge = [y, m, d].some((v) => v !== null);
    const ageBad = errors.years || errors.months || errors.days;
    const age = hasAge && !ageBad ? (y || 0) * 12 + (m || 0) + (d || 0) / DAYS_PER_MONTH : null;
    return {
      w: w !== null && !errors.weight ? w : null,
      age, errors, y, m, d,
      bad: Object.keys(errors).length > 0,
      empty: w === null && !hasAge && !Object.keys(errors).length,
    };
  }

  const ageText = (mo) => {
    if (mo < 1) { const d = Math.round(mo * DAYS_PER_MONTH); return `${d} hari`; }
    if (mo < 24) return `${fmt(mo, 1)} bulan`;
    return `${fmt(mo / 12, 1)} tahun`;
  };
  function ageRange([lo, hi]) {
    if (hi === INF) return lo <= 0 ? 'semua usia' : `≥ ${ageText(lo)}`;
    if (lo <= 0) return `< ${ageText(hi)}`;
    return `${ageText(lo)} – < ${ageText(hi)}`;
  }

  /* Perkiraan berat menurut usia; rentang sengaja lebar, hanya untuk menangkap salah ketik. */
  function expectedWeight(age) {
    if (age < 3) return 3.3 + (age / 3) * 2.7;
    if (age < 12) return (age + 9) / 2;
    const y = age / 12;
    if (y < 7) return 2 * y + 8;
    if (y < 13) return (7 * y - 5) / 2;
    return 43 + (y - 13) * 4;
  }
  function plausibility(p) {
    if (p.w === null || p.age === null) return null;
    const ew = expectedWeight(p.age);
    const lowF = p.age < 1 ? 0.3 : 0.6, highF = p.age >= 60 ? 2.2 : 1.6;
    if (p.w < ew * lowF) return `Berat ${fmt(p.w)} kg jauh di bawah perkiraan usia (sekitar ${fmt(ew, 0)} kg). Periksa lagi berat dan usianya.`;
    if (p.w > ew * highF) return `Berat ${fmt(p.w)} kg jauh di atas perkiraan usia (sekitar ${fmt(ew, 0)} kg). Periksa lagi. Pada obesitas, banyak obat dihitung dengan berat ideal.`;
    return null;
  }

  /* ── Memilih band ──────────────────────────────────── */
  function bandsOf(drug, reg) {
    const floorAge = drug.minAge ?? 1;
    return (reg.bands || [{}]).map((b) => {
      const m = { u: 'mg', ...reg, ...b };
      delete m.bands;
      m.a = b.a || reg.a || [floorAge, INF];
      m.w = b.w || reg.w || [0, INF];
      return m;
    });
  }
  const inside = (v, [lo, hi]) => v >= lo - EPS && v < hi - EPS;
  const hasWeightBand = (b) => b.w[0] > 0 || b.w[1] < INF;
  const needsWeight = (b) =>
    b.lo !== undefined || b.inf !== undefined || hasWeightBand(b) || (b.need || []).includes('w');

  function pick(drug, reg, p) {
    const bands = bandsOf(drug, reg);
    let pool = bands;
    let caution = null;
    if (p.age !== null) {
      pool = bands.filter((b) => inside(p.age, b.a));
      if (!pool.length) {
        const min = Math.min(...bands.map((b) => b.a[0]));
        const max = Math.max(...bands.map((b) => b.a[1]));
        let why = reg.why;
        if (!why && p.age < min) {
          why = p.age < 1 && min <= 1
            ? 'Tidak ada dosis neonatus di KIDOSE. Pakai formularium neonatus.'
            : `Tidak untuk usia < ${ageText(min)}.`;
        }
        return { status: 'blocked', why: why || `Hanya untuk usia < ${ageText(max)}.`, bands };
      }
    } else {
      /* BB ≥ 5 kg: band yang seluruhnya neonatus bisa disisihkan. Sisanya harus satu kelompok usia. */
      const unk = bands.find((b) => b.unk);
      if (unk) pool = [unk];
      else if (p.w === null || p.w >= 5) pool = bands.filter((b) => b.a[1] > 1);
      const kinds = new Set(pool.map((b) => b.a.join()));
      const min = Math.min(...pool.map((b) => b.a[0]));
      const mustAsk = !unk && (kinds.size !== 1 || min >= 24 || pool.some((b) => b.a[1] < INF)
        || pool.some((b) => (b.need || []).includes('age'))
        || (min > 0 && p.w !== null && p.w < 5));
      if (mustAsk) return { status: 'need-age', bands };
      if (unk) caution = unk.unk;
      else if (min > 0) caution = `Usia belum diisi. Angka ini hanya untuk usia ≥ ${ageText(min)}.`;
    }
    if (pool.some(needsWeight)) {
      if (p.w === null) return { status: 'need-weight', bands: pool };
      const fit = pool.filter((b) => inside(p.w, b.w));
      if (!fit.length) {
        const min = Math.min(...pool.map((b) => b.w[0]));
        const why = p.w < min ? reg.whyLight || `Tidak untuk berat < ${fmt(min)} kg.`
          : reg.whyHeavy || `Hanya untuk berat < ${fmt(Math.max(...pool.map((b) => b.w[1])))} kg.`;
        return { status: 'blocked', why, bands };
      }
      pool = fit;
    }
    return { status: 'ok', band: pool[0], caution, bands };
  }

  /* ── Aturan dosis sebagai teks ─────────────────────── */
  function ruleOf(b) {
    if (b.rule) return b.rule;
    const u = b.u || 'mg';
    let s;
    if (b.inf) s = `${range(b.inf.lo, b.inf.hi, b.inf.u, true)}`;
    else if (b.lo !== undefined) {
      s = b.per === 'day'
        ? `${range(b.lo, b.hi, `${u}/kg/hari`, true)}, dibagi ${b.div} dosis`
        : `${range(b.lo, b.hi, b.split ? `${u}/kg total` : `${u}/kg/kali`, true)}`;
      if (b.tgt !== undefined && b.lo !== b.hi) s = `${fmt(b.tgt)} (${range(b.lo, b.hi, '', true)}) ${u}/kg/kali`;
    } else if (b.fix !== undefined) {
      const [lo, hi] = [].concat(b.fix, b.fix);
      s = `${b.u === 'tablet' ? tabletCount([lo, hi]) : range(lo, Array.isArray(b.fix) ? b.fix[1] : hi, u, true)}/kali`;
    } else return '';
    const lim = [];
    if (b.max) lim.push(`${fmt(b.max)} ${u}${b.split ? '' : '/kali'}`);
    if (b.maxDayKg) lim.push(`${fmt(b.maxDayKg)} ${u}/kg/hari`);
    if (b.maxDay) lim.push(`${fmt(b.maxDay)} ${u}/hari`);
    return lim.length ? `${s}, maks ${lim.join(' atau ')}` : s;
  }

  /* ── Sediaan ───────────────────────────────────────── */
  const FR = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
  const ONE_THIRD = 1 / 3;
  function frac(n) {
    if (Math.abs(n - ONE_THIRD) < 1e-6) return '⅓';
    const w = Math.floor(n + EPS), f = Math.round((n - w) * 100) / 100;
    return `${w || !f ? w : ''}${FR[f] || ''}`;
  }
  const tabletCount = ([lo, hi]) => `${lo === hi ? frac(lo) : `${frac(lo)}–${frac(hi)}`} tablet`;

  function fractions(strength, step, lo, hi) {
    /* Pecahan yang jatuh di dalam rentang; toleransi 10% hanya ke bawah untuk dosis tunggal. */
    const single = hi - lo < hi * 0.05;
    const min = single ? lo * 0.9 : lo * 0.97, max = hi * (single ? 1.05 : 1.001);
    const out = [];
    for (let k = 1; k / step <= 12; k++) {
      const mg = (k / step) * strength;
      if (mg >= min - EPS && mg <= max + EPS) out.push(k / step);
    }
    if (single && out.length > 1) return [out.reduce((a, b) => (Math.abs(b * strength - hi) < Math.abs(a * strength - hi) ? b : a))];
    return out;
  }
  const NOFIT = { tab: 'Tidak pas dengan pecahan tablet ini', cap: 'Tidak pas dengan kapsul utuh', sup: 'Tidak ada kekuatan yang pas' };

  function prepOf(pr, dose, cap) {
    const label = pr.l || {
      liq: () => `Sirup ${fmt(pr.mg)} mg/${fmt(pr.ml)} ml`,
      tab: () => `Tablet ${fmt(pr.mg)} mg`,
      cap: () => `Kapsul ${fmt(pr.mg)} mg`,
      vial: () => `Vial ${fmt(pr.mg)} mg`,
      sup: () => `Suppositoria ${pr.sizes.map((x) => fmt(x)).join('/')} mg`,
    }[pr.k]();
    const { lo } = dose;
    const hi = dose.hi;
    if (pr.k === 'liq') {
      const c = pr.mg / pr.ml;
      const hv = hi / c, d = volDec(hv);
      let b = near(hv, d);
      if (cap && b * c > cap + EPS) b = floor(cap / c, d);
      let a = near(lo / c, volDec(lo / c));
      if (a > b || Math.abs(hi - lo) < EPS) a = b;
      const warn = b < 0.1 ? 'Volume < 0,1 ml tidak bisa diukur tepat. Encerkan dulu.' : null;
      return { label, text: `${a === b ? fmt(a) : `${fmt(a)}–${fmt(b)}`} ml`, warn };
    }
    if (pr.k === 'vial') {
      const b = floor(hi / pr.mg, 2), a = near(lo / pr.mg, 2);
      return { label, text: `${a >= b ? fmt(b) : `${fmt(a)}–${fmt(b)}`} vial` };
    }
    if (pr.k === 'sup') {
      const ok = pr.sizes.filter((s) => s >= lo * 0.8 && s <= Math.min(hi * 1.05, cap || INF) + EPS);
      return ok.length ? { label, text: `${ok.map((x) => fmt(x)).join(' atau ')} mg` } : { label, text: NOFIT.sup, miss: true };
    }
    const step = pr.k === 'cap' ? 1 : pr.s || 2;
    const hiCap = cap ? Math.min(hi, cap) : hi;
    const ok = fractions(pr.mg, step, lo, hiCap).filter((n) => !cap || n * pr.mg <= cap + EPS);
    if (!ok.length) return { label, text: NOFIT[pr.k], miss: true };
    const unit = pr.unit || (pr.k === 'cap' ? 'kapsul' : 'tablet');
    const a = ok[0], b = ok[ok.length - 1];
    return { label, text: `${a === b ? frac(a) : `${frac(a)}–${frac(b)}`} ${unit}` };
  }

  /* ── Infus ─────────────────────────────────────────── */
  function infusion(inf, w) {
    const perMin = /menit/.test(inf.u);
    return {
      unit: inf.u, lo: inf.lo, hi: inf.hi,
      mix: inf.mix.map((m) => {
        const mg = m.mg !== undefined ? m.mg : Math.min(m.mgKg * w, m.mgCap || INF);
        const conc = (mg * 1000) / m.ml;
        return {
          label: m.l.replace('{mg}', fmt(mg, mg < 20 ? 1 : 0)),
          mg, ml: m.ml, conc,
          rates: inf.steps.map((s) => ({ dose: s, ml: (s * w * (perMin ? 60 : 1)) / conc })),
        };
      }),
    };
  }

  /* ── Evaluasi ──────────────────────────────────────── */
  function evalRegimen(drug, reg, p) {
    const base = { t: reg.t, r: reg.r, ind: reg.ind, reg };
    if (p.bad) {
      const rules = rulesOf(bandsOf(drug, reg));
      return { ...base, status: 'invalid', rules, rule: rules.length ? rules[0].rule : '' };
    }
    const sel = pick(drug, reg, p);
    const rules = rulesOf(sel.bands);
    if (sel.status !== 'ok') return { ...base, status: sel.status, why: sel.why, rules, rule: rules.map((x) => x.rule).filter(Boolean)[0] || '' };
    const b = sel.band;
    const out = { ...base, status: 'ok', caution: sel.caution, rules, rule: ruleOf(b), f: b.f, n: [].concat(b.n || []), unit: b.u, band: b };
    if (b.text) return { ...out, text: b.text };
    if (b.rows) { const r = b.rows(p); return { ...out, text: r.head, rows: r.rows }; }
    if (b.inf) {
      out.inf = infusion(b.inf, p.w);
      out.text = range(b.inf.lo, b.inf.hi, b.inf.u, true);
      return out;
    }
    const dayCaps = [];
    if (b.maxDay) dayCaps.push(b.maxDay);
    if (b.maxDayKg && p.w !== null) dayCaps.push(b.maxDayKg * p.w);
    const maxDay = dayCaps.length ? Math.min(...dayCaps) : null;
    const count = b.per === 'day' ? b.div : (b.x ? b.x[0] : 1);
    let lo, hi, capped = false;
    const limit = Math.min(b.max || INF, maxDay ? maxDay / count : INF);
    const clamp = (v) => { if (v > limit + EPS) { capped = true; return limit; } return v; };
    if (b.fix !== undefined) {
      const f = Array.isArray(b.fix) ? b.fix : [b.fix, b.fix];
      lo = f[0]; hi = f[1];
    } else if (b.per === 'day') {
      lo = clamp((b.lo * p.w) / b.div); hi = clamp((b.hi * p.w) / b.div);
      out.day = { lo: lo * b.div, hi: hi * b.div };
    } else {
      lo = clamp(b.lo * p.w); hi = clamp(b.hi * p.w);
    }
    out.dose = { lo, hi, capped, exact: b.fix !== undefined };
    if (b.tgt !== undefined) out.dose.tgt = clamp(b.tgt * p.w);
    if (maxDay) out.maxDay = maxDay;
    const u = b.u;
    const show = (v) => (capped && v >= limit - EPS ? fmt(v, 2) : fmt(v, doseDec(v)));
    const A = b.fix !== undefined ? fmt(lo) : show(lo), B = b.fix !== undefined ? fmt(hi) : show(hi);
    out.text = u === 'tablet' ? tabletCount([lo, hi]) : `${A === B ? A : `${A}–${B}`} ${u}`;
    if (out.dose.tgt !== undefined && A !== B) { out.head = `${fmt(out.dose.tgt, doseDec(out.dose.tgt))} ${u}`; out.span = out.text; out.text = out.head; }
    if (out.day) out.dayText = `${range(out.day.lo, out.day.hi, u)}`;
    out.preps = (b.prep || []).map((pr) => prepOf(pr, out.dose, limit < INF ? limit : null));
    if (b.split) {
      out.rows = b.split.map(([label, part]) => {
        const d = { lo: lo * part, hi: hi * part };
        return [label, range(d.lo, d.hi, u), out.preps.map((x, i) => `${prepOf(b.prep[i], d, null).text}, ${x.label}`).join('; ')];
      });
      out.preps = [];
    }
    if (b.rate) {
      const r = Math.min(b.rate.kg * p.w, b.rate.max || INF);
      out.rate = `${fmt(r, r < 20 ? 1 : 0)} ${b.rate.u}`;
    }
    return out;
  }
  function rulesOf(bands) {
    return bands.map((b) => {
      const parts = [];
      if (b.a[0] > 0 || b.a[1] < INF) parts.push(ageRange(b.a));
      if (b.wl) parts.push(b.wl);
      else if (hasWeightBand(b)) parts.push(b.w[1] === INF ? `≥ ${fmt(b.w[0])} kg` : b.w[0] <= 0 ? `< ${fmt(b.w[1])} kg` : `${fmt(b.w[0])} – < ${fmt(b.w[1])} kg`);
      return { who: parts.join(', '), rule: ruleOf(b), f: b.f };
    }).filter((x) => x.rule);
  }

  function evalDrug(drug, p) {
    const regs = drug.reg.map((r) => evalRegimen(drug, r, p));
    const rank = { ok: 0, 'need-age': 1, 'need-weight': 1, invalid: 2, blocked: 3 };
    let head = regs[0];
    for (const r of regs) if (rank[r.status] < rank[head.status]) head = r;
    return { drug, regs, head };
  }

  K.engine = { parse, fmt, patient, plausibility, expectedWeight, ageText, ageRange, evalDrug, evalRegimen, bandsOf, ruleOf, DAYS_PER_MONTH };
})(typeof self !== 'undefined' ? self : globalThis);
