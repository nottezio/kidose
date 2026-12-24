(function (root) {
  'use strict';
  const { add, prep: { syr, drop, inj, tab, cap, sup }, Y, INF } = root.KIDOSE;

  add('nyeri', [
    { id: 'paracetamol', name: 'Paracetamol', kw: ['parasetamol', 'asetaminofen', 'sanmol', 'tempra', 'panadol', 'demam', 'antipiretik'],
      warn: ['Gizi buruk: 10 mg/kg tiap 8 jam, maks 30 mg/kg/hari.', 'Hitung total dari semua produk; banyak obat flu sudah berisi paracetamol.'],
      reg: [
        { t: 'Demam atau nyeri', r: 'PO', src: ['msf:paracetamol-acetaminophen-oral', 'ped:409', 'ped:411'], f: 'tiap 6 jam bila perlu', x: [4, 4],
          prep: [syr(120), syr(250), drop(100), tab(500)],
          bands: [{ a: [0, 1], lo: 10, hi: 10, maxDayKg: 40 }, { a: [1, INF], lo: 10, hi: 15, max: 1000, maxDay: 4000, maxDayKg: 60 }] },
        { t: 'Infus', r: 'IV', src: ['msf:paracetamol-acetaminophen-injectable'], f: 'tiap 6 jam, infus 15 menit', x: [4, 4], prep: [inj(10, 1, 'Infus 10 mg/ml')],
          bands: [{ a: [0, 1], lo: 7.5, hi: 7.5, maxDayKg: 30 },
            { a: [1, INF], w: [0, 10], lo: 7.5, hi: 7.5, maxDayKg: 30, n: 'Sumber menulis 10 mg/kg per kali dengan plafon 30 mg/kg/hari. Untuk jadwal tiap 6 jam itu berarti 7,5 mg/kg; bila memakai 10 mg/kg, beri tiap 8 jam.' },
            { a: [1, INF], w: [10, 50], lo: 15, hi: 15, max: 1000, maxDayKg: 60 }, { a: [1, INF], w: [50, INF], fix: 1000, maxDay: 4000 }] },
      ] },
    { id: 'ibuprofen', name: 'Ibuprofen', kw: ['proris', 'nsaid', 'demam', 'antiinflamasi'],
      warn: ['Hindari pada dugaan dengue, varisela, dehidrasi, gangguan ginjal, atau perdarahan.'],
      reg: [{ t: 'Demam atau nyeri', r: 'PO', src: ['msf:ibuprofen-oral', 'ped:409'], why: 'Tidak untuk usia ≤ 3 bulan.', f: 'tiap 6–8 jam, bersama makanan', x: [3, 4], prep: [syr(100), syr(200), tab(200), tab(400)],
        bands: [{ a: [3, 12 * Y], lo: 5, hi: 10, max: 400, maxDay: 1200, maxDayKg: 30 }, { a: [12 * Y, INF], fix: [200, 400], maxDay: 1200 }] }] },
    { id: 'asamMefenamat', name: 'Asam mefenamat', kw: ['mefinal', 'ponstan', 'nsaid', 'nyeri haid', 'dismenore'],
      warn: ['Bukan antipiretik lini pertama pada anak. Hindari pada dugaan dengue.'],
      reg: [
        { t: 'Dosis awal', r: 'PO', a: [14 * Y, INF], fix: 500, f: 'satu kali', prep: [tab(500, 1)], src: ['fda:mefenamic'] },
        { t: 'Lanjutan', r: 'PO', a: [14 * Y, INF], fix: 250, f: 'tiap 6 jam bila perlu, maks 7 hari', prep: [cap(250)], src: ['fda:mefenamic'] }] },
    { id: 'ketorolac', name: 'Ketorolac', kw: ['toradol', 'nsaid', 'nyeri pascaoperasi'],
      warn: ['Label FDA: keamanan < 17 tahun belum ditetapkan. Pemakaian ini off-label.', 'Jangan digabung NSAID lain. Hindari pada risiko perdarahan, hipovolemia, atau gangguan ginjal.'],
      reg: [{ t: 'Nyeri sedang–berat', r: 'IV', a: [2 * Y, 17 * Y], lo: 0.5, hi: 0.5, max: 15, x: [4, 4], f: 'tiap 6 jam, sesingkat mungkin (≤ 48 jam, paling lama 5 hari)', prep: [inj(30)], src: ['cheo-ketorolac', 'fda:ketorolac'] }] },
    { id: 'tramadol', name: 'Tramadol', kw: ['opioid', 'nyeri'],
      warn: ['Tidak untuk < 12 tahun: metabolisme CYP2D6 ultracepat dapat menyebabkan depresi napas fatal.', 'Hindari pada epilepsi dan bersama SSRI.'],
      reg: [{ t: 'Nyeri sedang', r: 'PO/IM/IV', a: [12 * Y, INF], fix: [50, 100], maxDay: 400, x: [4, 6], f: 'tiap 4–6 jam; IV pelan', prep: [cap(50), inj(50)], src: ['msf:tramadol-oral', 'ped:409'] }] },
    { id: 'codeine', name: 'Kodein', kw: ['codeine', 'opioid', 'antitusif'],
      warn: ['Tidak untuk < 12 tahun, dan tidak setelah tonsilektomi/adenoidektomi pada < 18 tahun.'],
      reg: [{ t: 'Nyeri sedang', r: 'PO', a: [12 * Y, INF], fix: [30, 60], maxDay: 240, f: 'tiap 4–6 jam', x: [4, 6], prep: [tab(10, 1), tab(15, 1), tab(20, 1)], src: ['msf:codeine-oral'] }] },
    { id: 'morphine', name: 'Morfin', ha: true, kw: ['morphine', 'opioid', 'mst'],
      warn: ['Siapkan nalokson dan pantau napas, SpO₂, serta sedasi.', 'Pada gangguan ginjal metabolit menumpuk; turunkan dosis.'],
      reg: [
        { t: 'Nyeri berat, dosis awal titrasi', r: 'IV', f: 'pelan; ulangi 0,05 mg/kg tiap 5–10 menit sampai nyeri terkendali', prep: [inj(10), inj(1, 1, 'Encer 1 mg/ml (10 mg + NaCl 0,9% sampai 10 ml)')], src: ['ped:410', 'msf:morphine-injectable'],
          bands: [{ a: [1, 6], lo: 0.05, hi: 0.05 }, { a: [6, INF], w: [0, 50], lo: 0.1, hi: 0.1, max: 3 }, { a: [6, INF], w: [50, INF], fix: [2, 3] }] },
        { t: 'Injeksi', r: 'SC/IM', src: ['ped:409'], prep: [inj(10), inj(1, 1, 'Encer 1 mg/ml')],
          bands: [{ a: [1, 6], lo: 0.1, hi: 0.2, f: 'tiap 6 jam' }, { a: [6, 12 * Y], lo: 0.1, hi: 0.2, max: 10, f: 'tiap 4 jam' }, { a: [12 * Y, INF], fix: [2.5, 10], f: 'tiap 4 jam' }] },
        { t: 'Lepas cepat', r: 'PO', f: 'tiap 4 jam', src: ['ped:409', 'msf:morphine-immediate-release-mir-oral'], prep: [tab(10, 2)],
          bands: [{ a: [1, 6], lo: 0.1, hi: 0.1 }, { a: [6, 24], lo: 0.2, hi: 0.2 }, { a: [24, 12 * Y], lo: 0.2, hi: 0.3, max: 10 }, { a: [12 * Y, INF], fix: [5, 10] }] },
        { t: 'Infus kontinu (ruang intensif)', r: 'IV', src: ['pch-morphine', 'rch-morphine'], n: 'Neonatus dan bayi muda: mulai dari angka terendah.',
          bands: [{ a: [0, 1], inf: { u: 'mcg/kg/jam', lo: 10, hi: 20, steps: [10, 15, 20], mix: [{ l: '10 mg + NaCl 0,9% sampai 50 ml', mg: 10, ml: 50 }] } },
            { a: [1, INF], inf: { u: 'mcg/kg/jam', lo: 10, hi: 40, steps: [10, 20, 30, 40], mix: [{ l: '10 mg + NaCl 0,9% sampai 50 ml', mg: 10, ml: 50 }, { l: '50 mg + NaCl 0,9% sampai 50 ml', mg: 50, ml: 50 }] } }] }] },
  ]);

  add('saraf', [
    { id: 'diazepam', name: 'Diazepam', kw: ['stesolid', 'valium', 'kejang', 'status epileptikus', 'kejang demam'],
      warn: ['Siapkan alat bantu napas. Lebih dari 2 dosis benzodiazepin menaikkan risiko henti napas.'],
      reg: [
        { t: 'Kejang aktif, rektal', r: 'PR', f: 'ulangi 1× setelah 10 menit bila masih kejang', src: ['msf:diazepam-solution', 'ped:235'], prep: [sup([5, 10], 'Rektal tube 5/10 mg'), inj(5)],
          n: ['Bila tube 5/10 mg tidak pas, pakai larutan injeksi 5 mg/ml lewat rektal.', 'Praktik umum memakai tube 5 mg untuk BB < 12 kg dan 10 mg untuk ≥ 12 kg. Pada 12–18 kg, tube 10 mg melebihi 0,5 mg/kg.'],
          bands: [{ a: [1, 12 * Y], lo: 0.5, hi: 0.5, max: 10 }, { a: [12 * Y, INF], lo: 0.5, hi: 0.5, max: 20 }] },
        { t: 'Kejang aktif, intravena', r: 'IV', lo: 0.2, hi: 0.3, max: 10, f: 'pelan 2–5 menit; ulangi 1× setelah 10 menit', src: ['msf:diazepam-solution', 'ped:235'], prep: [inj(5)] },
        { t: 'Profilaksis intermiten kejang demam', r: 'PO', a: [6, 6 * Y], lo: 0.3, hi: 0.3, max: 10, f: '3× sehari selama demam, umumnya 48 jam pertama', src: ['alo-kejang'], prep: [tab(2, 4), tab(5, 4)], n: 'Hanya untuk kejang demam dengan faktor risiko, bukan rutin.' }] },
    { id: 'midazolam', name: 'Midazolam', ha: true, kw: ['miloz', 'dormicum', 'kejang', 'sedasi', 'benzodiazepin'],
      warn: ['Pantau SpO₂ dan napas; antidot flumazenil.'],
      reg: [
        { t: 'Kejang aktif, bukal', r: 'Bukal', lo: 0.3, hi: 0.3, max: 10, f: 'ulangi 1× setelah 10 menit', prep: [inj(5)], src: ['ped:235'] },
        { t: 'Kejang aktif, intramuskular', r: 'IM', lo: 0.15, hi: 0.15, max: 10, f: 'ulangi 1× setelah 10 menit', prep: [inj(5)], src: ['ped:235'] },
        { t: 'Kejang aktif, intranasal', r: 'IN', lo: 0.2, hi: 0.2, max: 10, f: 'bagi dua lubang hidung, maks 1 ml per lubang', prep: [inj(5)], src: ['choa-seizure'], n: 'Sebagian protokol memakai 0,3 mg/kg.' },
        { t: 'Sedasi prosedur', r: 'IV', src: ['alo:midazolam'], f: 'pelan 2–3 menit, titrasi', prep: [inj(1), inj(5)],
          bands: [{ a: [6, 6 * Y], lo: 0.05, hi: 0.1, max: 6, n: 'Total maksimal 6 mg.' }, { a: [6 * Y, 12 * Y], lo: 0.025, hi: 0.05, max: 10, n: 'Total maksimal 10 mg.' }] }] },
    { id: 'levetiracetam', name: 'Levetiracetam', kw: ['keppra', 'kejang', 'epilepsi'],
      warn: ['Sesuaikan pada gangguan ginjal.'],
      reg: [
        { t: 'Status epileptikus', r: 'IV', lo: 40, hi: 40, max: 3000, f: 'infus 10 menit', prep: [inj(100)], src: ['ped:235'], n: 'Bila masih kejang, tambah 20 mg/kg (maks 1,5 g).' },
        { t: 'Rumatan', r: 'PO', f: '2× sehari, naikkan bertahap tiap 2 minggu', src: ['ped:237', 'fda:levetiracetam'], prep: [syr(100, 1, 'Sirup 100 mg/ml'), tab(250), tab(500)],
          bands: [{ a: [1, 6], lo: 7, hi: 21, n: 'Mulai dari angka terendah.' }, { a: [6, INF], w: [0, 50], lo: 10, hi: 30, max: 1500, n: 'Mulai dari angka terendah.' }, { a: [6, INF], w: [50, INF], fix: [250, 1500], n: 'Mulai dari angka terendah.' }] }] },
    { id: 'phenobarbital', name: 'Fenobarbital', kw: ['phenobarbital', 'luminal', 'sibital', 'kejang'],
      warn: ['Depresi napas, terutama setelah benzodiazepin.'],
      reg: [
        { t: 'Status epileptikus', r: 'IV', lo: 20, hi: 20, max: 1000, f: 'infus 20 menit, maks 1 mg/kg/menit', prep: [inj(200), inj(20, 1, 'Encer 20 mg/ml (1 ml + NaCl 0,9% 9 ml)')], src: ['msf:phenobarbital-injectable', 'ped:235'], n: 'Bila masih kejang, tambah 10 mg/kg satu kali.' },
        { t: 'Rumatan', r: 'PO', src: ['msf:phenobarbital-oral', 'ped:237'], prep: [tab(30), tab(100, 4)], f: '1× sehari malam; naikkan bertahap',
          bands: [{ a: [1, 12 * Y], lo: 2, hi: 6, max: 180, n: 'Mulai 2–3 mg/kg selama 2 minggu. MSF Paediatric Care menerima sampai 8 mg/kg pada 1–5 tahun.' }, { a: [12 * Y, INF], lo: 1, hi: 3, max: 180, n: 'Mulai 1 mg/kg (maks 60 mg).' }] }] },
    { id: 'fenitoin', name: 'Fenitoin', kw: ['phenytoin', 'dilantin', 'kejang'],
      warn: ['Encerkan hanya dengan NaCl 0,9%; mengendap dalam dextrose.', 'Pantau EKG dan tekanan darah selama loading.'],
      reg: [
        { t: 'Status epileptikus', r: 'IV', lo: 20, hi: 20, max: 2000, f: 'infus ≥ 20 menit', rate: { kg: 1, max: 50, u: 'mg/menit' }, prep: [inj(50), inj(5, 1, 'Encer 5 mg/ml (1 ml + NaCl 0,9% 9 ml)')], src: ['msf:phenytoin-injectable', 'ped:236'] },
        { t: 'Rumatan', r: 'PO', f: '2× sehari; kadar 10–20 mg/L', prep: [cap(100)], src: ['msf:phenytoin-oral'],
          bands: [{ a: [1, 12 * Y], lo: 1.5, hi: 5, max: 150, maxDay: 300, n: 'Mulai 1,5–2,5 mg/kg, naikkan tiap 3–4 minggu.' }, { a: [12 * Y, INF], fix: [75, 150], maxDay: 600, n: 'Naikkan sampai 150–200 mg 2× sehari bila perlu.' }] }] },
    { id: 'valproat', name: 'Asam valproat', kw: ['valproate', 'depakene', 'depakote', 'epilepsi', 'kejang'],
      warn: ['Hepatotoksik; hindari < 2 tahun, penyakit hati, dan gangguan metabolik.', 'Teratogenik: hindari pada remaja perempuan bila ada pilihan lain.'],
      reg: [
        { t: 'Status epileptikus', r: 'IV', a: [2 * Y, INF], lo: 20, hi: 20, max: 1500, f: 'infus 5 menit; boleh diulang 1×', src: ['ped:236'], prep: [inj(100)] },
        { t: 'Rumatan', r: 'PO', src: ['msf:valproic-acid-sodium-valproate-oral', 'ped:237'], prep: [syr(250), tab(250, 1), tab(500, 1)],
          bands: [{ a: [2 * Y, 12 * Y], lo: 5, hi: 15, max: 600, f: '2× sehari', n: 'Mulai 5–7,5 mg/kg, naikkan tiap minggu.' }, { a: [12 * Y, INF], fix: [500, 600], f: '1× sehari (dosis awal)', n: 'Naikkan 200 mg/hari tiap 3 hari sampai 500–1000 mg 2× sehari; maks 2500 mg/hari.' }] }] },
    { id: 'karbamazepin', name: 'Karbamazepin', kw: ['carbamazepine', 'tegretol', 'epilepsi'],
      warn: ['Dapat memperburuk epilepsi absans dan mioklonik.', 'Risiko SJS/TEN lebih tinggi pada pembawa HLA-B*15:02, yang sering ditemukan di Asia Tenggara.'],
      reg: [{ t: 'Epilepsi', r: 'PO', src: ['msf:carbamazepine-oral'], f: '2× sehari; naikkan tiap 3–7 hari', prep: [syr(100), tab(200)],
        bands: [{ a: [1, 12 * Y], lo: 2.5, hi: 5, max: 400, maxDayKg: 20, x: [2, 3], n: 'Mulai 2,5 mg/kg. Dosis akhir boleh 3× sehari.' }, { a: [12 * Y, INF], fix: [50, 100], maxDay: 1800, n: 'Naikkan sampai 200–400 mg 2–3× sehari.' }] }] },
  ]);
})(typeof self !== 'undefined' ? self : globalThis);
