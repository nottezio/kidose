(function (root) {
  'use strict';
  const K = root.KIDOSE;
  const { add, prep: { inj, liq, vial }, Y, INF } = K;
  const f = (v, d) => K.engine.fmt(v, d ?? (v < 10 ? 1 : 0));

  /* 4-2-1 (Holliday-Segar), sama dengan MSF Paediatric Care hlm. 392. */
  const hs = (w) => 4 * Math.min(w, 10) + 2 * Math.max(0, Math.min(w, 20) - 10) + Math.max(0, w - 20);
  K.maintenance = hs;
  const drip = (mlh) => [['Tetes makro (20 tetes/ml)', `${f(mlh / 3, 0)} tetes/menit`], ['Tetes mikro (60 tetes/ml)', `${f(mlh, 0)} tetes/menit`]];

  add('cairan', [
    { id: 'rumatan', name: 'Cairan rumatan', kw: ['maintenance', 'holliday segar', 'infus', 'tpm', 'ka-en'],
      warn: ['Pakai cairan isotonik berisi dextrose. Cairan hipotonik (KA-EN 1B, D5 ¼ NS) meningkatkan risiko hiponatremia.', 'Kurangi asupan oral dan obat infus dari total. Periksa elektrolit dan gula harian.'],
      reg: [{ t: 'Rumatan', r: 'IV', need: ['w'], rule: '4 ml/kg/jam (10 kg pertama) + 2 (10 kg kedua) + 1 (sisanya)', src: ['ped:391', 'ped:392', 'ped:393'],
        rows: (p) => { const h = hs(p.w); return { head: `${f(h, 0)} ml/jam`, rows: [['Kecepatan 100%', `${f(h, 0)} ml/jam`], ['Total sehari', `${f(h * 24, 0)} ml/24 jam`], ['Restriksi 70%', `${f(h * 0.7, 0)} ml/jam`, 'meningitis, TIK naik, pneumonia atau bronkiolitis berat'], ...drip(h), ['Cairan', 'D5-RL atau D5-NaCl 0,9%', 'buang 50 ml dari 500 ml RL, ganti 50 ml D50']] }; },
        n: 'Pada remaja besar total harian umumnya tidak perlu melebihi 2–2,5 liter.' }] },
    { id: 'diareDehidrasi', name: 'Dehidrasi diare (Rencana A, B, C)', kw: ['diare', 'oralit', 'ors', 'gastroenteritis', 'dehidrasi', 'rencana terapi'],
      warn: ['Gizi buruk memakai protokol lain (ReSoMal, cairan lebih lambat). Jangan pakai angka ini.', 'Beri zinc pada semua diare; lihat Zinc.'],
      reg: [
        { t: 'Rencana A: ganti tiap BAB cair', r: 'PO', u: 'ml', f: 'oralit setiap BAB cair', src: ['ped:191'], bands: [{ w: [0, 5], fix: 50 }, { w: [5, 10], fix: 100 }, { w: [10, 20.001], fix: 200, wl: '10–20 kg' }, { w: [20.001, INF], fix: 300, wl: '> 20 kg' }] },
        { t: 'Rencana B: dehidrasi ringan–sedang', r: 'PO/NGT', need: ['w'], rule: 'oralit 75 ml/kg dalam 4 jam', src: ['ped:197'], n: 'Nilai ulang setelah 4 jam. ASI diteruskan. Batas 4 liter dipasang KIDOSE.',
          rows: (p) => { const v = Math.min(75 * p.w, 4000); return { head: `${f(v, 0)} ml dalam 4 jam`, rows: [['Oralit total', `${f(v, 0)} ml`], ['Per jam', `${f(v / 4, 0)} ml/jam`], ['Per 5 menit', `${f(v / 48)} ml`]] }; } },
        { t: 'Rencana C: dehidrasi berat', r: 'IV', need: ['w', 'age'], rule: 'RL 30 ml/kg lalu 70 ml/kg', src: ['ped:196'], n: 'Nilai ulang tiap 15–30 menit. Bila tanpa akses IV: oralit 20 ml/kg/jam lewat NGT sambil merujuk.',
          rows: (p) => { const inf = p.age < 12; const a = 30 * p.w, b = 70 * p.w; const t2 = inf ? 5 : 2.5;
            return { head: `${f(a, 0)} ml lalu ${f(b, 0)} ml`, rows: [['Tahap 1', `${f(a, 0)} ml dalam ${inf ? '1 jam' : '30 menit'}`, `${f(inf ? a : a * 2, 0)} ml/jam`], ['Tahap 2', `${f(b, 0)} ml dalam ${inf ? '5 jam' : '2 jam 30 menit'}`, `${f(b / t2, 0)} ml/jam`], ['Kelompok usia', inf ? '< 12 bulan' : '≥ 12 bulan']] }; } }] },
    { id: 'resusitasi', name: 'Resusitasi cairan', ha: true, kw: ['syok', 'bolus', 'sepsis', 'hipovolemik', 'ringer laktat', 'perdarahan'],
      warn: ['Nilai ulang setelah tiap bolus. Hentikan bila ronki, hepatomegali, atau sesak bertambah.', 'Syok dengue memakai protokol dengue (kristaloid 10–20 ml/kg sesuai derajat) dengan pantauan hematokrit; tidak dihitung di sini.'],
      reg: [
        { t: 'Syok septik dengan hipotensi', r: 'IV', u: 'ml', lo: 10, hi: 20, max: 1000, f: 'RL per bolus, nilai ulang', src: ['ssc2020', 'ped:40', 'msf-shock'], n: 'Dengan ICU: total sampai 40–60 ml/kg dalam 1 jam pertama. Tanpa ICU dan tanpa hipotensi: jangan bolus, mulai cairan rumatan.' },
        { t: 'Syok hipovolemik non-perdarahan', r: 'IV', need: ['w', 'age'], rule: 'sama dengan Rencana C', src: ['msf-shock'], rows: (p) => ({ head: `${f(30 * p.w, 0)} ml`, rows: [['Tahap 1', `${f(30 * p.w, 0)} ml dalam ${p.age < 12 ? '1 jam' : '30 menit'}`], ['Tahap 2', `${f(70 * p.w, 0)} ml dalam ${p.age < 12 ? '5 jam' : '2 jam 30 menit'}`]] }) },
        { t: 'Syok perdarahan', r: 'IV', u: 'ml', lo: 20, hi: 20, max: 1000, f: 'RL satu kali, lalu darah 20 ml/kg secepatnya', src: ['msf-shock', 'ped:49'], n: 'Tambahkan asam traneksamat bila < 3 jam dari trauma.' },
        { t: 'Syok anafilaktik', r: 'IV', u: 'ml', lo: 10, hi: 10, max: 1000, f: 'RL cepat; ulangi 1× bila perlu', src: ['ped:47'], n: 'Epinefrin IM selalu lebih dulu.' }] },
    { id: 'dextrose', name: 'Dekstrosa (hipoglikemia)', kw: ['dextrose', 'glukosa', 'd10', 'd40', 'hipoglikemia', 'gula darah'], warn: ['Jangan memberi D40/D50 tanpa diencerkan.'],
      reg: [{ t: 'Gula darah < 60 mg/dL', r: 'IV', a: [0, INF], u: 'ml', lo: 2, hi: 2, f: 'D10, pelan 2–3 menit; periksa ulang 30 menit', src: ['ped:294', 'msf:glucose-50-dextrose-50-injectable'], n: ['Membuat D10 dari D40: 1 bagian D40 + 3 bagian air steril.', 'Tanpa akses IV: D10 10 ml/kg lewat NGT.'] }] },
    { id: 'kclOral', name: 'Kalium klorida oral', ha: true, kw: ['kcl', 'kalium', 'potassium', 'hipokalemia', 'ksr'], warn: ['Pastikan urine keluar dan fungsi ginjal baik. Pantau kalium dan EKG.', 'KCl intravena pekat tidak pernah diberikan bolus; tidak dihitung di KIDOSE.'],
      reg: [{ t: 'Hipokalemia ringan–sedang', r: 'PO', u: 'mmol', src: ['msf:potassium-chloride-immediate-release-oral', 'ped:401'], prep: [liq('Sirup KCl 7,5% (1 mmol/ml)', 1)], bands: [{ w: [0, 45], per: 'day', lo: 2, hi: 2, div: 2, f: '2× sehari, 2 hari' }, { w: [45, INF], fix: 30, f: '3× sehari' }] }] },
    { id: 'nacl3', name: 'NaCl 3%', ha: true, kw: ['hipertonik', 'hypertonic saline', 'tik', 'edema serebri', 'hiponatremia'], warn: ['Pantau natrium. Kenaikan umumnya dibatasi 8–10 mmol/L per 24 jam pada hiponatremia kronik.'],
      reg: [{ t: 'Tekanan intrakranial meningkat, herniasi', r: 'IV', u: 'ml', lo: 3, hi: 5, max: 250, f: 'dalam 10–15 menit', src: ['ped:290', 'ped:63'], n: 'Batas 250 ml dipasang KIDOSE (bolus dewasa lazim).' }] },
    { id: 'manitol', name: 'Manitol 20%', ha: true, kw: ['mannitol', 'tik', 'edema serebri'], warn: ['Pasang kateter urine. Hindari pada syok, anuria, gagal jantung.'],
      reg: [{ t: 'Tekanan intrakranial meningkat', r: 'IV', u: 'g', lo: 0.5, hi: 1, max: 100, f: 'dalam 20–30 menit; ulangi setelah 30 menit bila perlu', prep: [liq('Manitol 20% (0,2 g/ml)', 0.2)], src: ['ped:63', 'ped:290'], n: 'Label FDA tidak menetapkan dosis optimal anak. Batas 100 g dipasang KIDOSE.' }] },
  ]);

  add('darurat', [
    { id: 'epinephrine', name: 'Epinefrin (adrenalin)', ha: true, kw: ['epinephrine', 'adrenalin', 'anafilaksis', 'henti jantung', 'rjp', 'croup', 'stridor', 'syok'],
      warn: ['Dua konsentrasi: 1 mg/ml (1:1000) untuk IM dan nebul; 0,1 mg/ml (1:10.000) untuk IV/IO.'],
      reg: [
        { t: 'Henti jantung', r: 'IV/IO', a: [0, INF], lo: 0.01, hi: 0.01, max: 1, f: 'tiap 3–5 menit', prep: [inj(0.1, 1, 'Encer 1:10.000 (1 ml ampul 1 mg/ml + NaCl 0,9% 9 ml)')], src: ['ped:34'] },
        { t: 'Anafilaksis', r: 'IM', f: 'paha anterolateral; ulangi tiap 5 menit bila perlu', prep: [inj(1, 1, 'Ampul 1 mg/ml (1:1000), tanpa diencerkan')], src: ['ped:47', 'msf:epinephrine-epn-adrenaline-injectable'],
          n: 'Bila memakai dosis tetap: < 6 bulan 0,1–0,15 ml; 6 bulan–5 tahun 0,15 ml; 6–11 tahun 0,3 ml; ≥ 12 tahun 0,5 ml.',
          bands: [{ a: [0, 12 * Y], lo: 0.01, hi: 0.01, max: 0.3, unk: 'Usia belum diisi. Dibatasi 0,3 mg; remaja ≥ 12 tahun boleh 0,5 mg.' }, { a: [12 * Y, INF], lo: 0.01, hi: 0.01, max: 0.5 }] },
        { t: 'Croup sedang–berat, stridor', r: 'Nebul', a: [1, INF], lo: 0.5, hi: 0.5, max: 5, f: 'tiap 20 menit bila perlu; tambahkan NaCl 0,9% sampai 4–5 ml', prep: [inj(1, 1, 'Ampul 1 mg/ml (1:1000)')], src: ['ped:133', 'msf-croup', 'ped:48'], n: 'Selalu beri deksametason. Observasi ≥ 3–4 jam setelah nebul terakhir.' },
        { t: 'Syok, infus kontinu', r: 'IV', a: [0, INF], src: ['msf-shock', 'ped:40', 'ssc2020'], n: 'Mulai 0,05–0,1, naikkan 0,05 mcg/kg/menit tiap 10 menit.', inf: { u: 'mcg/kg/menit', lo: 0.05, hi: 1, steps: [0.05, 0.1, 0.2, 0.5, 1], mix: [{ l: '2 mg (2 ml) + NaCl 0,9% 38 ml', mg: 2, ml: 40 }] } }] },
    { id: 'norepinephrine', name: 'Norepinefrin', ha: true, kw: ['noradrenalin', 'norepinephrine', 'vasopresor', 'syok septik', 'levophed'], warn: ['Akses sentral bila mungkin; ekstravasasi menyebabkan nekrosis.', 'Label FDA: keamanan pada anak belum ditetapkan.', 'Pastikan label dalam mg basa. 2 mg tartrat = 1 mg basa.'],
      reg: [{ t: 'Syok hangat, infus kontinu', r: 'IV', a: [0, INF], src: ['msf-shock', 'ssc2020', 'fda:norepi'], n: 'Pilihan kedua setelah epinefrin di pedoman MSF anak.', inf: { u: 'mcg/kg/menit', lo: 0.05, hi: 1, steps: [0.05, 0.1, 0.2, 0.5, 1], mix: [{ l: '2 mg basa + D5 sampai 40 ml', mg: 2, ml: 40 }] } }] },
    { id: 'dobutamine', name: 'Dobutamin', ha: true, kw: ['dobutamine', 'inotropik', 'gagal jantung', 'syok kardiogenik'], warn: ['Koreksi hipovolemia dulu. Dapat menurunkan tekanan darah.'],
      reg: [{ t: 'Syok kardiogenik, infus kontinu', r: 'IV', a: [0, INF], src: ['alo:dobutamin'], inf: { u: 'mcg/kg/menit', lo: 2, hi: 20, steps: [2, 5, 10, 15, 20], mix: [{ l: '{mg} mg + D5 sampai 100 ml (6 × BB)', mgKg: 6, mgCap: 500, ml: 100 }] }, n: 'Dengan 6 × BB mg dalam 100 ml, 1 ml/jam = 1 mcg/kg/menit (sampai BB 83 kg).' }] },
    { id: 'dopamine', name: 'Dopamin', ha: true, kw: ['dopamine', 'inotropik', 'vasopresor'], warn: ['Bukan lini pertama syok septik anak; epinefrin atau norepinefrin lebih dipilih (SSC 2020).', 'Akses sentral bila mungkin.'],
      reg: [{ t: 'Hipotensi, infus kontinu', r: 'IV', a: [0, INF], src: ['fda:dopamine', 'ssc2020'], inf: { u: 'mcg/kg/menit', lo: 2, hi: 20, steps: [2, 5, 10, 15, 20], mix: [{ l: '{mg} mg + D5 sampai 100 ml (6 × BB)', mgKg: 6, mgCap: 500, ml: 100 }] }, n: 'Mulai 2–5 mcg/kg/menit. Dengan 6 × BB mg dalam 100 ml, 1 ml/jam = 1 mcg/kg/menit (sampai BB 83 kg).' }] },
    { id: 'atropine', name: 'Atropin', ha: true, kw: ['atropin', 'bradikardia', 'organofosfat', 'antidot'], warn: ['Pada bradikardia hipoksik, perbaiki oksigenasi dan beri epinefrin lebih dulu.'],
      reg: [
        { t: 'Bradikardia (vagal, blok AV)', r: 'IV/IO', a: [0, INF], lo: 0.02, hi: 0.02, max: 0.5, f: 'boleh diulang 1× setelah 5 menit', prep: [inj(0.25), inj(0.5)], unv: true, n: 'Dosis PALS yang lazim; dokumen AHA tidak terbuka saat audit.' },
        { t: 'Keracunan organofosfat/karbamat', r: 'IV/IM', a: [0, INF], lo: 0.02, hi: 0.05, max: 2, f: 'ulangi tiap 5–10 menit sampai sekret kering', prep: [inj(0.25), inj(0.5)], src: ['msf:atropine-injectable', 'ped:70'], n: 'Tidak ada dosis total maksimal; titrasi sampai atropinisasi.' }] },
    { id: 'adenosine', name: 'Adenosin', ha: true, kw: ['svt', 'takikardia supraventrikular', 'atp'], warn: ['Bolus secepatnya di vena proksimal, langsung bilas NaCl 0,9% 5–10 ml, rekam EKG.', 'Hindari pada asma berat dan WPW dengan fibrilasi atrium.'],
      reg: [
        { t: 'SVT, dosis pertama', r: 'IV', a: [0, INF], lo: 0.05, hi: 0.1, max: 6, f: 'bolus cepat', prep: [inj(3)], src: ['fda:adenosine'] },
        { t: 'SVT, dosis ulang', r: 'IV', a: [0, INF], lo: 0.1, hi: 0.2, max: 12, f: 'setelah 1–2 menit bila belum konversi', prep: [inj(3)], src: ['fda:adenosine'], n: 'Label: naikkan bertahap 0,05–0,1 mg/kg, plafon 0,3 mg/kg.' }] },
    { id: 'amiodarone', name: 'Amiodaron', ha: true, kw: ['amiodarone', 'vf', 'vt', 'aritmia', 'henti jantung'], warn: ['Hipotensi dan QT memanjang. Jangan digabung prokainamid.', 'Encerkan dengan D5.'],
      reg: [{ t: 'VF/VT tanpa nadi; VT/SVT refrakter', r: 'IV/IO', lo: 5, hi: 5, max: 300, f: 'henti jantung: bolus, boleh diulang sampai 3 dosis. Ada nadi: infus 20–60 menit', prep: [inj(50)], unv: true, n: 'Dosis PALS yang lazim; dokumen AHA tidak terbuka saat audit.' }] },
    { id: 'ketamine', name: 'Ketamin', ha: true, kw: ['ketamine', 'anestesi', 'intubasi', 'sedasi prosedur'], warn: ['Pantau jalan napas; laringospasme jarang tetapi berbahaya.', 'Siapkan alat isap dan alat jalan napas.'],
      reg: [
        { t: 'Induksi', r: 'IV', a: [3, INF], lo: 2, hi: 2, f: 'pelan ≥ 1 menit', prep: [inj(50), inj(10, 1, 'Encer 10 mg/ml')], src: ['msf:ketamine-injectable'] },
        { t: 'Rumatan', r: 'IV', a: [3, INF], lo: 0.5, hi: 1, f: 'sekitar tiap 15 menit', prep: [inj(50), inj(10, 1, 'Encer 10 mg/ml')], src: ['msf:ketamine-injectable'] },
        { t: 'Induksi', r: 'IM', a: [3, INF], lo: 8, hi: 10, f: 'mula kerja 5 menit', prep: [inj(50)], src: ['msf:ketamine-injectable'] },
        { t: 'Sedasi prosedur', r: 'IV', a: [3, INF], lo: 1, hi: 2, f: 'pelan ≥ 1 menit', prep: [inj(50), inj(10, 1, 'Encer 10 mg/ml')], unv: true, n: 'Angka dari KIDOSE versi lama; pedoman ACEP 2011 hanya terbaca abstraknya.' }] },
    { id: 'naloxone', name: 'Nalokson', kw: ['naloxone', 'narcan', 'opioid', 'antidot', 'overdosis'], warn: ['Masa kerja 20–30 menit, lebih pendek dari kebanyakan opioid. Observasi dan siapkan dosis ulang.'],
      reg: [
        { t: 'Depresi napas akibat opioid terapeutik', r: 'IV/IM', u: 'mcg', lo: 5, hi: 10, max: 400, f: 'tiap 2–3 menit sampai napas adekuat', prep: [liq('Ampul 0,4 mg/ml', 400), liq('Encer 40 mcg/ml (1 ml + NaCl 0,9% 9 ml)', 40)], src: ['msf:naloxone-injectable', 'ped:70'], n: 'Batas 400 mcg per kali dipasang KIDOSE.' },
        { t: 'Overdosis mengancam nyawa', r: 'IV/IM/IO', u: 'mcg', lo: 100, hi: 100, max: 2000, f: 'ulangi tiap 2–3 menit', prep: [liq('Ampul 0,4 mg/ml', 400)], src: ['ped:70'] },
        { t: 'Infus kontinu', r: 'IV', src: ['msf:naloxone-injectable'], inf: { u: 'mcg/kg/jam', lo: 1, hi: 5, steps: [1, 2, 5], mix: [{ l: '2 mg + D5 sampai 500 ml', mg: 2, ml: 500 }] } }] },
    { id: 'flumazenil', name: 'Flumazenil', kw: ['anexate', 'benzodiazepin', 'antidot', 'midazolam', 'diazepam'], warn: ['Dapat memicu kejang. Hindari pada epilepsi, pemakai benzodiazepin rutin, atau overdosis campuran trisiklik.'],
      reg: [{ t: 'Depresi napas akibat benzodiazepin', r: 'IV', u: 'mcg', lo: 10, hi: 10, max: 200, f: 'dalam 15 detik; ulangi tiap 1 menit, maks 5 dosis', prep: [liq('Ampul 0,1 mg/ml', 100)], src: ['ped:107', 'fda:flumazenil'] }] },
    { id: 'calciumGluconat', name: 'Kalsium glukonat 10%', ha: true, kw: ['calcium gluconate', 'hiperkalemia', 'hipokalsemia', 'tetani', 'keracunan magnesium'], warn: ['Pantau EKG; hentikan bila bradikardia. Jangan lewat jalur yang sama dengan bikarbonat atau seftriakson.', 'Ekstravasasi menyebabkan nekrosis.'],
      reg: [
        { t: 'Hiperkalemia dengan perubahan EKG', r: 'IV', a: [0, INF], u: 'ml', lo: 0.5, hi: 0.5, max: 10, f: 'dalam 3 menit', src: ['ped:268', 'ped:403'], n: '0,5 ml/kg = 50 mg/kg kalsium glukonat.' },
        { t: 'Hipokalsemia berat, tetani, kejang', r: 'IV', a: [0, INF], u: 'ml', lo: 0.5, hi: 0.5, max: 10, f: 'pelan ≥ 5 menit', src: ['msf:calcium-gluconate-injectable'], n: 'Lanjutkan 2–4 ml/kg (maks 40 ml) sebagai infus 24 jam.' }] },
    { id: 'sodiumBicarbonat', name: 'Natrium bikarbonat', ha: true, kw: ['sodium bicarbonate', 'meylon', 'bicnat', 'asidosis', 'hiperkalemia'], warn: ['Tidak rutin pada henti jantung. Pastikan ventilasi memadai.', 'Jangan dicampur kalsium atau katekolamin. Encerkan 1:1; neonatus pakai 4,2%.'],
      reg: [{ t: 'Asidosis metabolik berat, hiperkalemia', r: 'IV', u: 'mEq', lo: 1, hi: 1, max: 50, f: 'pelan', prep: [liq('8,4% (1 mEq/ml)', 1), liq('7,5% (0,9 mEq/ml)', 0.9)], unv: true, n: 'Sumber MSF hanya memuat komposisi, tanpa dosis anak.' }] },
    { id: 'magnesiumSulfate', name: 'Magnesium sulfat', ha: true, kw: ['mgso4', 'asma berat', 'torsades', 'hipomagnesemia'], warn: ['Hipotensi dan depresi napas; antidot kalsium glukonat 10% 0,5 ml/kg.', 'Turunkan dosis pada gangguan ginjal.'],
      reg: [
        { t: 'Asma berat tak respons', r: 'IV', a: [2 * Y, INF], lo: 40, hi: 40, max: 2000, f: 'infus 20 menit dalam NaCl 0,9%', prep: [inj(200, 1, 'MgSO₄ 20% (200 mg/ml)'), inj(400, 1, 'MgSO₄ 40% (400 mg/ml)')], src: ['ped:159'] },
        { t: 'Hipomagnesemia, torsades de pointes', r: 'IV', lo: 25, hi: 50, max: 2000, f: 'infus 15–20 menit; hipomagnesemia tiap 6 jam, 2–3 dosis', prep: [inj(200, 1, 'MgSO₄ 20% (200 mg/ml)'), inj(400, 1, 'MgSO₄ 40% (400 mg/ml)')], src: ['alo:magnesium-sulfat'] }] },
    { id: 'traneksamat', name: 'Asam traneksamat', kw: ['tranexamic acid', 'kalnex', 'perdarahan', 'trauma'], warn: ['Hindari pada trombosis aktif. Injeksi cepat menyebabkan hipotensi; dosis tinggi memicu kejang.'],
      reg: [{ t: 'Perdarahan trauma < 3 jam', r: 'IV', lo: 15, hi: 15, max: 1000, f: 'dalam 10 menit', prep: [inj(100), inj(50)], src: ['ped:54', 'ped:49', 'msf-shock'], n: 'Dosis kedua yang sama diberikan sebagai infus 8 jam.' }] },
    { id: 'nac', name: 'Asetilsistein IV', kw: ['acetylcysteine', 'nac', 'paracetamol', 'keracunan', 'antidot'], warn: ['Reaksi anafilaktoid paling sering pada jam pertama; hentikan sementara, beri antihistamin, lanjutkan lebih lambat.'],
      reg: [
        { t: 'Overdosis paracetamol, tahap 1', r: 'IV', lo: 200, hi: 200, max: 22000, f: 'dalam D5, infus 4 jam', prep: [inj(200)], src: ['ped:67', 'ped:70'], n: 'Batas setara BB 110 kg.' },
        { t: 'Overdosis paracetamol, tahap 2', r: 'IV', lo: 100, hi: 100, max: 11000, f: 'dalam D5, infus 16 jam berikutnya', prep: [inj(200)], src: ['ped:67', 'ped:70'] }] },
  ]);
})(typeof self !== 'undefined' ? self : globalThis);
