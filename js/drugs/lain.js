(function (root) {
  'use strict';
  const { add, prep: { syr, drop, inj, liq, tab, cap, vial }, Y, INF } = root.KIDOSE;
  const MCG = (l, mcg, ml) => liq(l, mcg, ml);

  add('jamur', [
    { id: 'oseltamivir', name: 'Oseltamivir', kw: ['tamiflu', 'influenza', 'flu'], warn: ['Paling bermanfaat bila dimulai ≤ 48 jam. Sesuaikan pada gangguan ginjal.'],
      reg: [{ t: 'Influenza, terapi', r: 'PO', src: ['fda:oseltamivir'], f: '2× sehari, 5 hari', prep: [syr(6, 1, 'Suspensi 6 mg/ml'), cap(75)],
        bands: [{ a: [0.5, 12], lo: 3, hi: 3 }, { a: [12, 13 * Y], w: [0, 15.001], fix: 30, wl: '≤ 15 kg' }, { a: [12, 13 * Y], w: [15.001, 23.001], fix: 45, wl: '> 15–23 kg' }, { a: [12, 13 * Y], w: [23.001, 40.001], fix: 60, wl: '> 23–40 kg' }, { a: [12, 13 * Y], w: [40.001, INF], fix: 75, wl: '> 40 kg' }, { a: [13 * Y, INF], fix: 75 }] }] },
    { id: 'acyclovir', name: 'Asiklovir', kw: ['acyclovir', 'aciclovir', 'zovirax', 'herpes', 'varisela', 'ensefalitis'], warn: ['Hidrasi cukup; infus < 1 jam menyebabkan nefropati kristal. Sesuaikan pada gangguan ginjal.'],
      reg: [
        { t: 'Ensefalitis herpes', r: 'IV', src: ['fda:acyclovir'], f: 'tiap 8 jam, infus ≥ 1 jam', prep: [inj(5, 1, 'Encer 5 mg/ml')], bands: [{ a: [0, 3], lo: 10, hi: 20, n: 'Label 10 mg/kg; dosis 15–20 mg/kg dipakai untuk herpes neonatus walau keamanannya belum mapan menurut label.' }, { a: [3, 12 * Y], lo: 20, hi: 20 }, { a: [12 * Y, INF], lo: 10, hi: 10 }] },
        { t: 'Varisela', r: 'PO', a: [2 * Y, INF], lo: 20, hi: 20, max: 800, f: '4× sehari, 5 hari; mulai ≤ 24 jam', prep: [syr(200), tab(200), tab(400)], src: ['fda:acyclovir_po'], n: 'Anak sehat dengan varisela ringan umumnya tidak perlu antivirus.' }] },
    { id: 'fluconazole', name: 'Flukonazol', kw: ['fluconazole', 'diflucan', 'kandida', 'kriptokokus'], warn: ['Memperpanjang QT; banyak interaksi. Sesuaikan pada gangguan ginjal.'],
      reg: [
        { t: 'Kandidiasis orofaring/esofagus', r: 'PO/IV', lo: 3, hi: 6, max: 200, f: '1× sehari; orofaring 7–14 hari, esofagus 14–21 hari', prep: [syr(50), cap(50), cap(150), inj(2, 1, 'Infus 200 mg/100 ml')], src: ['msf:fluconazole-oral', 'msf:fluconazole-injectable'] },
        { t: 'Kandidiasis invasif', r: 'IV', lo: 6, hi: 12, max: 400, f: '1× sehari', prep: [inj(2, 1, 'Infus 200 mg/100 ml')], src: ['fda:fluconazole'], n: 'Dosis awal 2× dosis harian sering dipakai; konsultasikan.' },
        { t: 'Meningitis kriptokokus, bersama amfoterisin B', r: 'PO/IV', lo: 12, hi: 12, max: 800, f: '1× sehari', prep: [inj(2, 1, 'Infus 200 mg/100 ml'), cap(150)], src: ['msf:fluconazole-oral', 'ped:354'] }] },
    { id: 'nystatin', name: 'Nistatin', kw: ['nystatin', 'mycostatin', 'candistatin', 'kandidiasis oral', 'thrush'], warn: ['Oleskan merata, jangan makan/minum 10 menit setelahnya. Teruskan 48 jam setelah lesi hilang.'],
      reg: [{ t: 'Kandidiasis oral, 100.000 IU/ml', r: 'PO', u: 'ml', src: ['fda:nystatin', 'msf:nystatin-oral'], f: '4× sehari, 7 hari', bands: [{ a: [0, 1], fix: 1 }, { a: [1, 12], fix: [1, 2], n: 'MSF 1 ml; label FDA 2 ml.' }, { a: [12, INF], fix: [4, 6], n: 'MSF cukup 1 ml.' }] }] },
    { id: 'griseofulvin', name: 'Griseofulvin', kw: ['tinea kapitis', 'dermatofita', 'jamur kulit'], warn: ['Kontraindikasi: porfiria, gagal hati, kehamilan. Minum dengan makanan berlemak.'],
      reg: [{ t: 'Tinea kapitis, tinea luas', r: 'PO', src: ['msf:griseofulvin-oral'], f: '1× sehari; kulit kepala ≥ 6 minggu', prep: [tab(125), tab(500, 4)], bands: [{ a: [12, 12 * Y], lo: 10, hi: 20, max: 500 }, { a: [12 * Y, INF], fix: [500, 1000] }] }] },
    { id: 'albendazole', name: 'Albendazol', kw: ['albendazole', 'cacing', 'askaris', 'cacing tambang', 'trikuris'], warn: ['Neurosistiserkosis dan hidatidosis: tangani dengan spesialis.'],
      reg: [
        { t: 'Askaris, kremi, cacing tambang', r: 'PO', a: [6, INF], src: ['msf:albendazole-oral', 'who-deworm'], f: 'dosis tunggal; kremi ulangi 2–4 minggu', prep: [syr(200), tab(400)], bands: [{ a: [6, 24], fix: 200, n: 'WHO: setengah dosis untuk < 24 bulan. MSF: 400 mg bila BB ≥ 10 kg.' }, { a: [24, INF], w: [0, 10], fix: 200 }, { a: [24, INF], w: [10, INF], fix: 400 }] },
        { t: 'Trikuris, strongiloides', r: 'PO', src: ['msf:albendazole-oral', 'ped:193'], f: '1× sehari, 3 hari', prep: [syr(200), tab(400)], bands: [{ a: [6, 24], fix: 200 }, { a: [24, INF], w: [0, 10], fix: 200 }, { a: [24, INF], w: [10, INF], fix: 400 }] }] },
    { id: 'mebendazole', name: 'Mebendazol', kw: ['mebendazole', 'vermox', 'cacing', 'kremi'], warn: [],
      reg: [
        { t: 'Askaris, trikuris, cacing tambang', r: 'PO', a: [6, INF], src: ['msf:mebendazole-oral', 'ped:193'], f: '2× sehari, 3 hari', prep: [tab(100)], bands: [{ w: [0, 10], fix: 50, n: 'MSF Paediatric Care lebih ketat: hanya ≥ 12 bulan dan > 10 kg.' }, { w: [10, INF], fix: 100 }] },
        { t: 'Kremi', r: 'PO', a: [6, INF], src: ['msf:mebendazole-oral'], f: 'dosis tunggal, ulangi 2–4 minggu', prep: [tab(100)], bands: [{ w: [0, 10], fix: 50 }, { w: [10, INF], fix: 100 }] }] },
    { id: 'pyrantelPamoate', name: 'Pirantel pamoat', kw: ['pyrantel', 'combantrin', 'cacing', 'kremi', 'askaris'], warn: ['< 2 tahun hanya atas arahan dokter (label).'],
      reg: [{ t: 'Askaris, kremi', r: 'PO', a: [6, INF], lo: 11, hi: 11, max: 1000, f: 'dosis tunggal; kremi ulangi 2 minggu', prep: [syr(125), tab(125), tab(250)], src: ['fda:pyrantel', 'alo:pirantel-pamoat'] }] },
    { id: 'ivermectin', name: 'Ivermektin', kw: ['ivermectin', 'skabies', 'strongiloides'], warn: ['Skabies krusta: beberapa dosis, bersama terapi topikal.'],
      reg: [{ t: 'Skabies', r: 'PO', w: [15, INF], lo: 0.2, hi: 0.2, f: 'dosis tunggal, ulangi 1 minggu', prep: [tab(3, 1), tab(12, 4)], src: ['msf:ivermectin-oral'], whyLight: 'Tidak untuk BB < 15 kg; pakai permetrin.' }] },
    { id: 'permethrin', name: 'Permetrin 5% krim', kw: ['permethrin', 'scabimite', 'skabies'], warn: ['Obati semua kontak serumah pada hari yang sama; cuci pakaian dan sprei.'],
      reg: [{ t: 'Skabies', r: 'Topikal', a: [2, INF], text: 'Oles leher sampai kaki', rule: 'Oles seluruh tubuh, bilas 8–14 jam', f: 'bilas setelah 8–14 jam; ulangi 14 hari bila tungau masih hidup', n: 'Pada bayi, oleskan juga kulit kepala, pelipis, dan dahi. Hindari mata dan mulut.', src: ['fda:permethrin'] }] },
  ]);

  add('jantung', [
    { id: 'furosemide', name: 'Furosemid', kw: ['furosemide', 'lasix', 'diuretik', 'edema', 'gagal jantung'], warn: ['Pantau kalium, natrium, dan tekanan darah. Sindrom nefrotik: pastikan tidak hipovolemia.'],
      reg: [
        { t: 'Gagal jantung, edema', r: 'PO', src: ['ped:223', 'ped:264', 'fda:furosemide'], prep: [tab(40, 4)], bands: [{ a: [1, 12 * Y], lo: 1, hi: 2, max: 80, f: '2× sehari; mulai 1 mg/kg', n: 'Bila perlu sampai 4× sehari, maks 6 mg/kg/hari. > 3 mg/kg/hari: pantau kalium.' }, { a: [12 * Y, INF], fix: [20, 40], f: '1× sehari' }] },
        { t: 'Gagal jantung, edema berat', r: 'IV', src: ['ped:223'], prep: [inj(10)], bands: [{ a: [1, 12 * Y], lo: 0.5, hi: 1, max: 40, f: 'tiap 8 jam' }, { a: [12 * Y, INF], fix: [20, 40], f: 'tiap 8 jam bila perlu' }] },
        { t: 'Kelebihan cairan akut', r: 'IV', lo: 0.5, hi: 0.5, max: 40, f: 'ulangi 1× bila perlu', prep: [inj(10)], src: ['ped:196', 'ped:41'] }] },
    { id: 'spironolactone', name: 'Spironolakton', kw: ['spironolactone', 'aldactone', 'diuretik', 'gagal jantung'], warn: ['Hiperkalemia, terutama bersama ACE inhibitor.'],
      reg: [{ t: 'Gagal jantung, tambahan furosemid', r: 'PO', lo: 0.5, hi: 1.5, max: 50, x: [1, 2], f: '1–2× sehari', prep: [tab(25, 4), tab(100, 4)], src: ['ped:223'], n: 'Batas 50 mg per kali dipasang KIDOSE.' }] },
    { id: 'captopril', name: 'Kaptopril', kw: ['ace inhibitor', 'hipertensi', 'gagal jantung', 'capoten'], warn: ['Label FDA: keamanan pada anak belum ditetapkan.', 'Hipotensi dosis pertama, hiperkalemia, gangguan ginjal. Kontraindikasi: kehamilan, stenosis arteri renalis bilateral.'],
      reg: [{ t: 'Hipertensi, gagal jantung', r: 'PO', unv: true, x: [3, 4], maxDayKg: 6, prep: [tab(12.5, 4), tab(25, 4)], bands: [{ a: [1, 12], lo: 0.05, hi: 0.3, f: 'tiap 8 jam, mulai terendah' }, { a: [12, INF], lo: 0.2, hi: 0.5, max: 50, maxDay: 150, f: 'tiap 8 jam, mulai terendah' }], n: 'Angka dari praktik umum. Mulai rendah, naikkan sesuai tekanan darah.' }] },
    { id: 'amlodipine', name: 'Amlodipin', kw: ['amlodipine', 'norvasc', 'hipertensi', 'ccb'], warn: ['Edema tungkai, sakit kepala. Efek penuh dalam 1–2 minggu.'],
      reg: [{ t: 'Hipertensi', r: 'PO', f: '1× sehari', prep: [tab(5, 4), tab(10, 4)], src: ['fda:amlodipine', 'ped:268', 'ped:260'], bands: [{ a: [1, 6 * Y], lo: 0.1, hi: 0.2, max: 5, n: 'Mulai 0,1 mg/kg.' }, { a: [6 * Y, INF], fix: [2.5, 5], n: 'Label FDA: > 5 mg/hari belum diteliti pada anak.' }] }] },
    { id: 'propranolol', name: 'Propranolol', kw: ['inderal', 'beta blocker', 'hipertensi', 'svt', 'tetralogi'], warn: ['Kontraindikasi: asma, blok AV, gagal jantung akut.', 'Hipoglikemia pada bayi; beri bersama makan.'],
      reg: [
        { t: 'Hipertensi', r: 'PO', per: 'day', lo: 1, hi: 4, div: 3, maxDay: 640, f: '3× sehari', prep: [tab(10, 4), tab(40, 4)], src: ['alo:propranolol'], n: 'Mulai 1–2 mg/kg/hari.' },
        { t: 'Aritmia, dosis awal', r: 'PO', per: 'day', lo: 1.5, hi: 2, div: 4, maxDay: 160, f: '4× sehari', prep: [tab(10, 4)], src: ['alo:propranolol'], n: 'Titrasi oleh kardiologi anak. Batas awal 160 mg/hari dipasang KIDOSE.' }] },
    { id: 'digoxin', name: 'Digoksin', ha: true, kw: ['lanoxin', 'digoxin', 'gagal jantung', 'fibrilasi atrium'], warn: ['Jendela terapi sempit. Hitung dua orang; perhatikan mcg, bukan mg.', 'Koreksi kalium dulu. Turunkan dosis pada gangguan ginjal.', 'Prematur butuh dosis lebih rendah; tidak dihitung di sini.'],
      reg: [
        { t: 'Rumatan', r: 'PO', u: 'mcg', src: ['fda:digoxin_sol'], prep: [MCG('Eliksir 50 mcg/ml', 50), { ...tab(250, 4), l: 'Tablet 0,25 mg (250 mcg)' }],
          bands: [{ a: [0, 1], lo: 3.8, hi: 5.6, f: '2× sehari' }, { a: [1, 24], lo: 5.6, hi: 9.4, f: '2× sehari' }, { a: [24, 5 * Y], lo: 4.7, hi: 6.6, f: '2× sehari' }, { a: [5 * Y, 10 * Y], lo: 2.8, hi: 5.6, max: 125, f: '2× sehari' }, { a: [10 * Y, INF], lo: 3, hi: 4.5, max: 250, f: '1× sehari' }], n: 'Batas mutlak dipasang KIDOSE dari dosis dewasa lazim.' },
        { t: 'Digitalisasi, dosis total', r: 'PO', u: 'mcg', src: ['fda:digoxin_sol'], split: [['Dosis 1 (½ total)', 0.5], ['Dosis 2 (¼), 6–8 jam kemudian', 0.25], ['Dosis 3 (¼), 6–8 jam kemudian', 0.25]], f: 'dosis TOTAL, jangan diberikan sekaligus', prep: [MCG('Eliksir 50 mcg/ml', 50)],
          bands: [{ a: [0, 1], lo: 25, hi: 35 }, { a: [1, 24], lo: 35, hi: 60 }, { a: [24, 5 * Y], lo: 30, hi: 45 }, { a: [5 * Y, 10 * Y], lo: 20, hi: 35 }, { a: [10 * Y, INF], lo: 10, hi: 15, max: 1500 }] },
        { t: 'Digitalisasi, dosis total', r: 'IV', u: 'mcg', src: ['fda:digoxin_iv'], split: [['Dosis 1 (½ total)', 0.5], ['Dosis 2 (¼), 6–8 jam kemudian', 0.25], ['Dosis 3 (¼), 6–8 jam kemudian', 0.25]], f: 'dosis TOTAL, jangan diberikan sekaligus; tiap tahap pelan ≥ 5 menit', prep: [MCG('Ampul 250 mcg/ml', 250)],
          bands: [{ a: [0, 1], lo: 20, hi: 30 }, { a: [1, 24], lo: 30, hi: 50 }, { a: [24, 5 * Y], lo: 25, hi: 35 }, { a: [5 * Y, 10 * Y], lo: 15, hi: 30 }, { a: [10 * Y, INF], lo: 8, hi: 12, max: 1000 }] }] },
  ]);

  add('nutrisi', [
    { id: 'zinc', name: 'Zinc', kw: ['zinc', 'seng', 'diare', 'zinkid'], warn: ['Dapat memicu muntah; beri setelah makan.'],
      reg: [{ t: 'Diare akut', r: 'PO', src: ['ped:191', 'msf:zinc-sulfate-oral'], f: '1× sehari, 10 hari meski diare berhenti', prep: [syr(20), tab(20)], bands: [{ a: [1, 6], fix: 10 }, { a: [6, 6 * Y], fix: 20 }], why: undefined }] },
    { id: 'vitaminA', name: 'Vitamin A', kw: ['retinol', 'campak', 'xeroftalmia', 'gizi buruk'], warn: ['Pastikan belum menerima dosis tinggi dalam 1 bulan terakhir, kecuali campak atau xeroftalmia. Toksik bila berulang.'],
      reg: [
        { t: 'Campak', r: 'PO', u: 'IU', src: ['ped:114', 'ped:380'], f: '1× sehari, hari 1 dan 2 (dosis sama)', n: 'Bila ada gejala mata: ulangi dosis yang sama pada minggu ke-2.', bands: [{ a: [0, 6], fix: 50000 }, { a: [6, 12], fix: 100000 }, { a: [12, INF], fix: 200000 }] },
        { t: 'Xeroftalmia, defisiensi', r: 'PO', u: 'IU', src: ['msf:retinol-vitamin-a-oral'], f: 'hari 1, 2, dan 8 (atau 15)', bands: [{ a: [0, 6], fix: 50000 }, { a: [6, 12], fix: 100000 }, { a: [12, INF], fix: 200000 }] },
        { t: 'Suplementasi rutin', r: 'PO', u: 'IU', a: [6, 5 * Y], src: ['msf:retinol-vitamin-a-oral'], f: 'tiap 6 bulan (Februari dan Agustus)', bands: [{ a: [6, 12], fix: 100000 }, { a: [12, 5 * Y], fix: 200000 }], n: 'Kapsul biru 100.000 IU, kapsul merah 200.000 IU.' }] },
    { id: 'ironSulfate', name: 'Besi (elemental)', kw: ['iron', 'ferrous', 'anemia', 'sangobion', 'ferriz', 'zat besi'], warn: ['Angka dalam besi elemental (Fe). Tunda pada infeksi akut berat dan gizi buruk fase awal.', 'Overdosis besi fatal pada balita: simpan jauh dari jangkauan.'],
      reg: [
        { t: 'Anemia defisiensi besi', r: 'PO', u: 'mg Fe', src: ['ped:303', 'msf:ferrous-salts'], prep: [syr(15, 5, 'Sirup 15 mg Fe/5 ml'), { ...tab(60), l: 'Tablet FeSO₄ 300 mg (60 mg Fe)' }], n: 'Teruskan 3 bulan setelah Hb normal.', bands: [{ a: [1, 6 * Y], lo: 1.5, hi: 3, max: 65, f: '2× sehari' }, { a: [6 * Y, 12 * Y], fix: [60, 65], f: '2× sehari' }, { a: [12 * Y, INF], fix: [60, 65], f: '2–3× sehari' }] },
        { t: 'Pencegahan', r: 'PO', u: 'mg Fe', src: ['msf:ferrous-salts'], f: '1× sehari', prep: [drop(15), syr(15, 5, 'Sirup 15 mg Fe/5 ml'), { ...tab(60), l: 'Tablet FeSO₄ 300 mg (60 mg Fe)' }], bands: [{ a: [1, 12 * Y], lo: 1, hi: 2, max: 65 }, { a: [12 * Y, INF], fix: [60, 65] }] }] },
    { id: 'folicAcid', name: 'Asam folat', kw: ['folic acid', 'anemia', 'talasemia', 'hemolitik'], warn: ['Singkirkan defisiensi B12 pada anemia megaloblastik.'],
      reg: [{ t: 'Defisiensi folat, anemia hemolitik kronik', r: 'PO', src: ['ped:303', 'ped:312'], f: '1× sehari', prep: [tab(1), tab(5)], bands: [{ a: [1, 12], fix: 2.5 }, { a: [12, INF], fix: 5 }], n: 'MSF Essential Drugs memakai 0,5 mg/kg untuk < 1 tahun.' }] },
    { id: 'vitaminD', name: 'Vitamin D (kolekalsiferol)', kw: ['vitamin d3', 'cholecalciferol', 'rakhitis', 'defisiensi'], warn: ['Pastikan asupan kalsium cukup. Pantau kalsium pada dosis terapi.'],
      reg: [
        { t: 'Rakhitis, defisiensi', r: 'PO', u: 'IU', src: ['msf:colecalciferol-vitamin-d3-oral'], f: '1× sehari, 3 bulan', prep: [{ ...tab(1000, 1), l: 'Tablet 1000 IU' }], bands: [{ a: [0, 12], fix: 2000 }, { a: [12, 12 * Y], fix: [3000, 6000] }, { a: [12 * Y, INF], fix: 6000 }] },
        { t: 'Pencegahan', r: 'PO', u: 'IU', src: ['msf:colecalciferol-vitamin-d3-oral'], f: '1× sehari', prep: [liq('Drops 400 IU/ml', 400), { ...tab(400, 1), l: 'Tablet 400 IU' }], bands: [{ a: [0, 12], fix: 400 }, { a: [12, INF], fix: 600 }] }] },
    { id: 'vitaminK', name: 'Vitamin K1 (fitomenadion)', kw: ['phytomenadione', 'neo-k', 'perdarahan neonatus', 'hdn', 'vkdb'], warn: ['IV hanya bila perlu, sangat pelan; risiko anafilaksis.'],
      reg: [
        { t: 'Profilaksis bayi baru lahir', r: 'IM', a: [0, 1], src: ['msf:phytomenadione-vitamin-k1-injectable'], f: 'dosis tunggal, hari lahir', prep: [inj(2, 1, 'Ampul 2 mg/ml')], bands: [{ w: [0, 1.5], fix: 0.5 }, { w: [1.5, INF], fix: 1 }] },
        { t: 'Perdarahan akibat defisiensi vitamin K', r: 'IM/IV', a: [0, 6], fix: 1, f: 'tiap 8 jam bila perlu', prep: [inj(2, 1, 'Ampul 2 mg/ml')], src: ['msf:phytomenadione-vitamin-k1-injectable'], n: 'Perdarahan berat: tambahkan plasma beku segar.' }] },
    { id: 'levothyroxine', name: 'Levotiroksin', kw: ['levothyroxine', 'euthyrox', 'thyrax', 'hipotiroid kongenital'], warn: ['Hipotiroid kongenital: mulai dalam 2 minggu pertama kehidupan. Jangan bersama besi, kalsium, atau soya.'],
      reg: [{ t: 'Hipotiroid', r: 'PO', u: 'mcg', per: 'day', div: 1, src: ['fda:levothyroxine'], f: '1× sehari, perut kosong; sesuaikan TSH/fT4', prep: [tab(50, 4), tab(100, 4)].map((x, i) => ({ ...x, l: `Tablet ${[50, 100][i]} mcg` })),
        bands: [{ a: [0, 3], lo: 10, hi: 15 }, { a: [3, 6], lo: 8, hi: 10 }, { a: [6, 12], lo: 6, hi: 8 }, { a: [12, 6 * Y], lo: 5, hi: 6 }, { a: [6 * Y, 12 * Y], lo: 4, hi: 5, max: 200 }, { a: [12 * Y, INF], lo: 2, hi: 3, max: 200 }], n: 'Batas 200 mcg/hari dipasang KIDOSE.' }] },
    { id: 'caffeine', name: 'Kafein sitrat', kw: ['caffeine citrate', 'apnea prematuritas', 'neonatus'], warn: ['Dosis dalam kafein sitrat (2× kafein basa).', 'Khusus apnea prematuritas di ruang neonatus.'],
      reg: [
        { t: 'Dosis awal', r: 'IV', a: [0, 3], lo: 20, hi: 20, f: 'infus 30 menit, satu kali', prep: [inj(20)], src: ['fda:caffeine'] },
        { t: 'Rumatan', r: 'IV/PO', a: [0, 3], lo: 5, hi: 5, f: '1× sehari, mulai 24 jam setelah dosis awal', prep: [inj(20)], src: ['fda:caffeine'] }] },
  ]);
})(typeof self !== 'undefined' ? self : globalThis);
