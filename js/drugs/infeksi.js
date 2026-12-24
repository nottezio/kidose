(function (root) {
  'use strict';
  const { add, prep: { syr, drop, inj, liq, tab, cap, vial }, Y, INF } = root.KIDOSE;
  const COAMOX = 'msf:amoxicillin-clavulanic-acid-co-amoxiclav-oral';
  const COTRIM = 'msf:co-trimoxazole-sulfamethoxazole-smx-trimethoprim-tmp-oral';

  add('antibiotik', [
    { id: 'amoxicillin', name: 'Amoksisilin', kw: ['amoxicillin', 'amoxsan', 'penisilin', 'faringitis', 'pneumonia', 'otitis'],
      warn: ['Kontraindikasi: alergi penisilin.'],
      reg: [
        { t: 'Infeksi ringan–sedang', r: 'PO', lo: 25, hi: 25, max: 1000, f: '2× sehari', prep: [syr(125), syr(250), drop(100), tab(500)], src: ['msf:amoxicillin-oral'] },
        { t: 'Pneumonia, tifoid sensitif (dosis tinggi)', r: 'PO', lo: 30, hi: 30, max: 1000, f: '3× sehari', prep: [syr(125), syr(250), tab(500)], src: ['msf:amoxicillin-oral', 'ped:111'], n: 'Alternatif 45 mg/kg 2× sehari, maks 1 g per kali.' }] },
    { id: 'amoxClav', name: 'Amoksisilin-klavulanat', kw: ['amoxiclav', 'co-amoxiclav', 'augmentin', 'clavulanate'],
      warn: ['Semua angka dalam komponen amoksisilin. Pakai sediaan rasio 7:1 atau 8:1 untuk dosis 50 mg/kg; sirup 4:1 dosis tinggi memberi klavulanat berlebih dan diare.'],
      reg: [
        { t: 'Otitis media, sinusitis, kulit, gigitan', r: 'PO', w: [0, 40], lo: 25, hi: 25, max: 1000, f: '2× sehari', prep: [syr(125, 5, 'Sirup 125/31,25 mg per 5 ml'), syr(250, 5, 'Sirup 250/62,5 mg per 5 ml'), syr(400, 5, 'Sirup 400/57 mg per 5 ml (7:1)')], src: [COAMOX], whyHeavy: 'BB ≥ 40 kg: 875/125 mg 2× sehari.' },
        { t: 'ISK, lanjutan infeksi berat', r: 'PO', a: [3, INF], w: [0, 40], lo: 50, hi: 50, max: 1000, f: '2× sehari; ISK 7 hari', prep: [syr(400, 5, 'Sirup 400/57 mg per 5 ml (7:1)')], src: [COAMOX, 'ped:257'], whyHeavy: 'BB ≥ 40 kg: 875/125 mg 3× sehari.' },
        { t: 'Infeksi berat', r: 'IV', src: ['ped:138'], bands: [{ a: [1, 3], lo: 50, hi: 50, f: 'tiap 12 jam' }, { a: [3, INF], w: [0, 40], lo: 50, hi: 50, max: 2000, maxDay: 6000, x: [3, 3], f: 'tiap 8 jam' }, { a: [3, INF], w: [40, INF], fix: 2000, maxDay: 6000, f: 'tiap 8 jam' }] }] },
    { id: 'ampicillin', name: 'Ampisilin', kw: ['ampicillin', 'penisilin', 'sepsis', 'pneumonia', 'ampiGenta'],
      warn: ['Kontraindikasi: alergi penisilin.'],
      reg: [{ t: 'Infeksi berat', r: 'IV/IM', src: ['msf:ampicillin-injectable', 'ped:86', 'ped:89'], prep: [inj(250, 1, 'Vial 1 g dalam 4 ml (250 mg/ml)')],
        bands: [{ a: [0, 8 / 30.4375], lo: 50, hi: 100, f: 'tiap 12 jam' }, { a: [8 / 30.4375, 1], lo: 50, hi: 100, f: 'tiap 8 jam' }, { a: [1, INF], lo: 50, hi: 100, max: 2000, f: 'tiap 8 jam' }] }] },
    { id: 'ampisulbactam', name: 'Ampisilin-sulbaktam', kw: ['unasyn', 'viccillin sx', 'ampicillin sulbactam'],
      warn: ['Angka adalah jumlah ampisilin + sulbaktam (2:1).'],
      reg: [{ t: 'Infeksi kulit; infeksi lain sesuai kultur', r: 'IV', a: [12, INF], per: 'day', lo: 300, hi: 300, div: 4, max: 3000, f: 'tiap 6 jam, infus 15–30 menit', prep: [vial(1500)], src: ['fda:ampisulbactam'] }] },
    { id: 'gentamicin', name: 'Gentamisin', kw: ['gentamicin', 'aminoglikosida', 'sepsis', 'ampiGenta', 'garamycin'],
      warn: ['Nefrotoksik dan ototoksik; sesuaikan pada gangguan ginjal. Umumnya ≤ 7 hari.'],
      reg: [{ t: 'Infeksi berat', r: 'IV/IM', src: ['msf:gentamicin-injectable', 'ped:86'], prep: [inj(40), inj(10)],
        bands: [{ a: [0, 8 / 30.4375], w: [0, 2], lo: 5, hi: 5, f: 'tiap 36 jam' }, { a: [0, 8 / 30.4375], w: [2, INF], lo: 5, hi: 5, f: '1× sehari' }, { a: [8 / 30.4375, 1], lo: 5, hi: 5, f: '1× sehari' },
          { a: [1, INF], lo: 4.5, hi: 7.5, max: 400, f: '1× sehari', n: 'Sumber tidak menetapkan maksimum absolut; KIDOSE membatasi 400 mg (setara 5–6 mg/kg dewasa). Di atas itu pandu dengan kadar.' }] }] },
    { id: 'amikacin', name: 'Amikasin', kw: ['amikacin', 'aminoglikosida', 'gram negatif'],
      warn: ['Nefrotoksik dan ototoksik; pantau ginjal dan kadar.'],
      reg: [
        { t: 'Infeksi gram negatif', r: 'IV/IM', lo: 15, hi: 15, max: 1500, f: '1× sehari, infus 30–60 menit', prep: [inj(125), inj(250)], src: ['ped:86', 'ped:257', 'fda:amikacin'] },
        { t: 'Neonatus, dosis awal', r: 'IV', a: [0, 1], lo: 10, hi: 10, f: 'satu kali', prep: [inj(125)], src: ['fda:amikacin'] },
        { t: 'Neonatus, lanjutan', r: 'IV', a: [0, 1], lo: 7.5, hi: 7.5, f: 'tiap 12 jam', prep: [inj(125)], src: ['fda:amikacin'], n: 'Pada prematur interval lebih panjang; ikuti protokol neonatus.' }] },
    { id: 'ceftriaxone', name: 'Seftriakson', kw: ['ceftriaxone', 'sefalosporin', 'meningitis', 'tifoid', 'ceftriCefota'],
      warn: ['Neonatus: jangan bila ikterus atau menerima kalsium IV; pakai sefotaksim.', 'Jangan dicampur larutan berisi kalsium (termasuk Ringer laktat).'],
      reg: [
        { t: 'Infeksi berat', r: 'IV', src: ['ped:86', 'msf:ceftriaxone-injectable'], f: '1× sehari, infus 30 menit', prep: [inj(100, 1, 'Vial 1 g dalam 10 ml (100 mg/ml)')],
          bands: [{ a: [0, 1], lo: 50, hi: 80 }, { a: [1, INF], w: [0, 50], lo: 80, hi: 80, max: 4000 }, { a: [1, INF], w: [50, INF], fix: 2000 }] },
        { t: 'Meningitis', r: 'IV', lo: 100, hi: 100, max: 4000, f: '1× sehari', prep: [inj(100, 1, 'Vial 1 g dalam 10 ml (100 mg/ml)')], src: ['ped:89', 'msf:ceftriaxone-injectable'] },
        { t: 'Demam tifoid', r: 'IV', lo: 50, hi: 100, max: 4000, f: '1× sehari, 10–14 hari', prep: [inj(100, 1, 'Vial 1 g dalam 10 ml (100 mg/ml)')], src: ['ped:111', 'msf:ceftriaxone-injectable'] }] },
    { id: 'cefotaxime', name: 'Sefotaksim', kw: ['cefotaxime', 'sefalosporin', 'meningitis', 'sepsis neonatus', 'ceftriCefota'], warn: [],
      reg: [
        { t: 'Infeksi berat', r: 'IV', src: ['msf:cefotaxime-injectable', 'ped:86'], prep: [inj(100, 1, 'Vial 1 g dalam 10 ml (100 mg/ml)')],
          bands: [{ a: [0, 8 / 30.4375], lo: 50, hi: 50, f: 'tiap 12 jam' }, { a: [8 / 30.4375, 1], lo: 50, hi: 50, f: 'tiap 8 jam' }, { a: [1, INF], lo: 50, hi: 50, max: 2000, f: 'tiap 8 jam' }] },
        { t: 'Meningitis', r: 'IV', lo: 50, hi: 50, max: 2000, f: 'tiap 6 jam', prep: [inj(100, 1, 'Vial 1 g dalam 10 ml (100 mg/ml)')], src: ['ped:89'] }] },
    { id: 'ceftazidime', name: 'Seftazidim', kw: ['ceftazidime', 'pseudomonas', 'sefalosporin'], warn: ['Sesuaikan pada gangguan ginjal.'],
      reg: [{ t: 'Infeksi Pseudomonas/nosokomial', r: 'IV', src: ['fda:ceftazidime'], prep: [inj(100, 1, 'Vial 1 g dalam 10 ml (100 mg/ml)')], bands: [{ a: [0, 1], lo: 30, hi: 30, f: 'tiap 12 jam' }, { a: [1, 12 * Y], lo: 30, hi: 50, max: 2000, maxDay: 6000, x: [3, 3], f: 'tiap 8 jam' }, { a: [12 * Y, INF], fix: [1000, 2000], maxDay: 6000, f: 'tiap 8–12 jam' }] }] },
    { id: 'cefazolin', name: 'Sefazolin', kw: ['cefazolin', 'sefalosporin', 'mssa', 'profilaksis bedah'], warn: [],
      reg: [{ t: 'Infeksi sedang–berat', r: 'IV', per: 'day', lo: 25, hi: 50, div: 3, maxDay: 6000, f: 'tiap 8 jam', prep: [inj(100, 1, 'Vial 1 g dalam 10 ml (100 mg/ml)')], src: ['fda:cefazolin', 'ped:323'], n: 'Infeksi berat sampai 100 mg/kg/hari.' }] },
    { id: 'cefixime', name: 'Sefiksim', kw: ['cefixime', 'cefspan', 'sefalosporin', 'isk', 'tifoid'], warn: [],
      reg: [
        { t: 'ISK, otitis, faringitis', r: 'PO', a: [3, INF], per: 'day', lo: 8, hi: 8, div: 1, maxDay: 400, f: '1× sehari (boleh dibagi 2)', prep: [syr(100), cap(100), cap(200)], src: ['ped:257', 'msf:cefixime-oral', 'fda:cefixime'], n: 'Label FDA mulai 6 bulan; MSF memakai mulai 3 bulan untuk ISK.' },
        { t: 'Demam tifoid', r: 'PO', a: [6, INF], lo: 10, hi: 10, max: 200, f: '2× sehari, 10–14 hari', prep: [syr(100), cap(100), cap(200)], src: ['ped:111', 'msf:cefixime-oral'] }] },
    { id: 'cefadroxil', name: 'Sefadroksil', kw: ['cefadroxil', 'cefat', 'sefalosporin', 'faringitis', 'impetigo'], warn: [],
      reg: [{ t: 'Faringitis, kulit, ISK', r: 'PO', per: 'day', lo: 30, hi: 30, div: 2, maxDay: 2000, f: '2× sehari; faringitis 10 hari', prep: [syr(125), syr(250), cap(500)], src: ['fda:cefadroxil', 'alo:cefadroxil'] }] },
    { id: 'cefalexin', name: 'Sefaleksin', kw: ['cephalexin', 'cefalexin', 'sefalosporin', 'impetigo', 'selulitis'], warn: [],
      reg: [{ t: 'Infeksi kulit dan jaringan lunak', r: 'PO', src: ['msf:cefalexin-oral'], prep: [syr(125), cap(250), cap(500)], bands: [{ a: [0, 7 / 30.4375], lo: 25, hi: 25, f: '2× sehari' }, { a: [7 / 30.4375, 1], lo: 25, hi: 25, f: '3× sehari' }, { a: [1, 12 * Y], lo: 12.5, hi: 25, max: 1000, f: '2× sehari' }, { a: [12 * Y, INF], fix: 1000, f: '2× sehari' }] }] },
    { id: 'cefuroxime', name: 'Sefuroksim aksetil', kw: ['cefuroxime', 'zinnat', 'sefalosporin'], warn: ['Suspensi dan tablet tidak setara mg-per-mg.'],
      reg: [{ t: 'Faringitis, infeksi ringan', r: 'PO', a: [3, 12 * Y], lo: 10, hi: 10, max: 125, f: 'tiap 12 jam', prep: [syr(125)], src: ['alo:cefuroxime'] }, { t: 'Otitis media, sinusitis (mampu menelan tablet)', r: 'PO', a: [5 * Y, 13 * Y], fix: 250, f: 'tiap 12 jam, 10 hari', prep: [tab(250, 1)], src: ['fda:cefuroxime'], n: 'Batas ≥ 5 tahun dipasang KIDOSE karena tablet tidak boleh digerus.' }] },
    { id: 'meropenem', name: 'Meropenem', kw: ['karbapenem', 'esbl', 'meronem'], warn: ['Cadangan: infeksi berat, ESBL, atau sesuai kultur.', 'Menurunkan kadar valproat secara bermakna.'],
      reg: [
        { t: 'Infeksi intraabdomen, sepsis, tifoid resistan', r: 'IV', a: [3, INF], lo: 20, hi: 20, max: 1000, f: 'tiap 8 jam', prep: [inj(50, 1, 'Vial 1 g dalam 20 ml (50 mg/ml)')], src: ['fda:meropenem', 'ped:111'] },
        { t: 'Meningitis, infeksi sangat berat', r: 'IV', a: [3, INF], lo: 40, hi: 40, max: 2000, f: 'tiap 8 jam', prep: [inj(50, 1, 'Vial 1 g dalam 20 ml (50 mg/ml)')], src: ['fda:meropenem'] },
        { t: 'Infeksi kulit berkomplikasi', r: 'IV', a: [3, INF], lo: 10, hi: 10, max: 500, f: 'tiap 8 jam', prep: [inj(50, 1, 'Vial 1 g dalam 20 ml (50 mg/ml)')], src: ['fda:meropenem'] }] },
    { id: 'vancomycin', name: 'Vankomisin', kw: ['vancomycin', 'mrsa', 'glikopeptida'], warn: ['Infus ≥ 60 menit; terlalu cepat memicu reaksi infus.', 'Pandu dengan AUC₂₄ 400–600; target trough 15–20 tidak lagi dianjurkan. Pantau kreatinin.'],
      reg: [
        { t: 'Infeksi MRSA berat', r: 'IV', src: ['vanco2020'], prep: [inj(5, 1, 'Encer 5 mg/ml')],
          bands: [{ a: [3, 12 * Y], per: 'day', lo: 60, hi: 80, div: 4, maxDay: 3600, f: 'tiap 6 jam' }, { a: [12 * Y, INF], per: 'day', lo: 60, hi: 70, div: 4, maxDay: 3600, f: 'tiap 6–8 jam' }] },
        { t: 'Dosis label', r: 'IV', a: [1, INF], lo: 10, hi: 10, max: 500, f: 'tiap 6 jam', prep: [inj(5, 1, 'Encer 5 mg/ml')], src: ['fda:vancomycin'], n: 'Lebih rendah dari konsensus 2020; titik awal konservatif sambil menunggu kadar.' },
        { t: 'Neonatus, dosis awal', r: 'IV', a: [0, 1], lo: 15, hi: 15, f: 'satu kali', prep: [inj(5, 1, 'Encer 5 mg/ml')], src: ['fda:vancomycin'] },
        { t: 'Neonatus, lanjutan', r: 'IV', src: ['fda:vancomycin'], prep: [inj(5, 1, 'Encer 5 mg/ml')], bands: [{ a: [0, 7 / 30.4375], lo: 10, hi: 10, f: 'tiap 12 jam' }, { a: [7 / 30.4375, 1], lo: 10, hi: 10, f: 'tiap 8 jam' }] }] },
    { id: 'clindamycin', name: 'Klindamisin', kw: ['clindamycin', 'dalacin', 'anaerob', 'mrsa'], warn: ['Hentikan bila diare berat (kolitis C. difficile).'],
      reg: [
        { t: 'Infeksi kulit, tulang, pneumonia', r: 'PO', lo: 10, hi: 13, max: 600, f: '3× sehari', prep: [syr(75), cap(150), cap(300)], src: ['msf:clindamycin-oral'] },
        { t: 'Infeksi berat', r: 'IV', src: ['msf:clindamycin-injectable', 'ped:137'], prep: [inj(150)],
          bands: [{ a: [0, 8 / 30.4375], w: [0, 2], lo: 5, hi: 5, f: 'tiap 12 jam' }, { a: [0, 8 / 30.4375], w: [2, INF], lo: 5, hi: 5, f: 'tiap 8 jam' }, { a: [8 / 30.4375, 1], w: [0, 2], lo: 5, hi: 5, f: 'tiap 8 jam' }, { a: [8 / 30.4375, 1], w: [2, INF], lo: 10, hi: 10, f: 'tiap 8 jam' }, { a: [1, INF], lo: 10, hi: 10, max: 600, f: 'tiap 8 jam', n: 'Infeksi nekrotikans: 10–13 mg/kg, maks 900 mg.' }] }] },
    { id: 'cloxacillin', name: 'Kloksasilin', kw: ['cloxacillin', 'stafilokokus', 'mssa', 'osteomielitis'], warn: ['Kontraindikasi: alergi penisilin.'],
      reg: [
        { t: 'Infeksi stafilokokus berat', r: 'IV', src: ['msf:cloxacillin-injectable', 'ped:118'], prep: [inj(125, 1, 'Vial 500 mg dalam 4 ml (125 mg/ml)')],
          bands: [{ a: [0, 8 / 30.4375], w: [0, 2], lo: 50, hi: 50, f: 'tiap 12 jam' }, { a: [0, 8 / 30.4375], w: [2, INF], lo: 50, hi: 50, f: 'tiap 8 jam' }, { a: [8 / 30.4375, 1], w: [0, 2], lo: 50, hi: 50, f: 'tiap 8 jam' }, { a: [8 / 30.4375, 1], w: [2, INF], lo: 50, hi: 50, f: 'tiap 6 jam' }, { a: [1, INF], lo: 25, hi: 50, max: 2000, f: 'tiap 6 jam' }] },
        { t: 'Lanjutan oral', r: 'PO', a: [10 * Y, INF], lo: 15, hi: 15, max: 1000, f: '3× sehari, perut kosong', prep: [cap(250), cap(500)], src: ['msf:cloxacillin-oral'] }] },
    { id: 'penicillinV', name: 'Fenoksimetilpenisilin', kw: ['penisilin v', 'penicillin v', 'faringitis', 'difteri', 'demam rematik'], warn: ['Kontraindikasi: alergi penisilin.'],
      reg: [
        { t: 'Faringitis streptokokus', r: 'PO', src: ['msf:phenoxymethylpenicillin-penicillin-v-oral'], f: '2× sehari, 10 hari', prep: [tab(250), tab(500)], bands: [{ w: [0, 10], fix: 125 }, { w: [10, 21], fix: 250 }, { w: [21, 39], fix: 500 }, { w: [39, INF], fix: 1000 }] },
        { t: 'Difteri (lanjutan oral)', r: 'PO', lo: 10, hi: 15, max: 500, f: '4× sehari, total 14 hari', prep: [tab(250), tab(500)], src: ['msf:phenoxymethylpenicillin-penicillin-v-oral', 'ped:152'] }] },
    { id: 'benzathine', name: 'Benzatin penisilin G', kw: ['benzathine', 'penadur', 'demam rematik', 'faringitis'], warn: ['Hanya IM dalam. IV dapat menyebabkan henti jantung.', 'Siapkan epinefrin.'],
      reg: [{ t: 'Faringitis streptokokus, demam rematik', r: 'IM', u: 'IU', src: ['msf:benzathine-benzylpenicillin-injectable', 'ped:226'], f: 'dosis tunggal; profilaksis sekunder diulang tiap 3–4 minggu', bands: [{ w: [0, 30], fix: 600000 }, { w: [30, INF], fix: 1200000 }] }] },
    { id: 'penicillinG', name: 'Benzilpenisilin (penisilin G)', kw: ['penicillin g', 'penisilin prokain', 'tetanus', 'difteri', 'meningitis'], warn: ['Kontraindikasi: alergi penisilin.'],
      reg: [
        { t: 'Tetanus', r: 'IV', u: 'IU', lo: 50000, hi: 50000, max: 4000000, f: 'tiap 6 jam, 7–10 hari', src: ['ped:106'], n: 'Metronidazol lebih dipilih.' },
        { t: 'Meningitis', r: 'IV', u: 'IU', lo: 100000, hi: 100000, max: 4000000, f: 'tiap 6 jam', src: ['ped:89'] },
        { t: 'Difteri', r: 'IV/IM', u: 'IU', lo: 25000, hi: 25000, max: 1000000, f: 'tiap 6 jam', src: ['msf:benzylpenicillin-penicillin-g-injectable', 'ped:153'] }] },
    { id: 'azithromycin', name: 'Azitromisin', kw: ['azithromycin', 'zithromax', 'makrolid', 'pertusis', 'atipik', 'tifoid'], warn: ['Memperpanjang QT.'],
      reg: [
        { t: 'Pneumonia atipik', r: 'PO', lo: 10, hi: 10, max: 500, f: '1× sehari, 5 hari', prep: [syr(200), tab(250), tab(500)], src: ['msf:azithromycin-oral', 'ped:144'] },
        { t: 'Demam tifoid tanpa komplikasi', r: 'PO', lo: 10, hi: 20, max: 1000, f: '1× sehari, 7 hari', prep: [syr(200), tab(500)], src: ['msf:azithromycin-oral', 'ped:111'] },
        { t: 'Pertusis, hari 1', r: 'PO', lo: 10, hi: 10, max: 500, f: 'hari 1; < 6 bulan teruskan 10 mg/kg selama 5 hari', prep: [syr(200)], src: ['ped:155', 'msf:azithromycin-oral'] },
        { t: 'Pertusis, hari 2–5', r: 'PO', a: [6, INF], lo: 5, hi: 5, max: 250, f: '1× sehari', prep: [syr(200)], src: ['ped:155', 'msf:azithromycin-oral'], why: '< 6 bulan: teruskan 10 mg/kg/hari sampai hari ke-5.' },
        { t: 'Kolera', r: 'PO', lo: 20, hi: 20, max: 1000, f: 'dosis tunggal', prep: [syr(200), tab(500)], src: ['msf:azithromycin-oral'] }] },
    { id: 'erythromycin', name: 'Eritromisin', kw: ['erythromycin', 'erysanbe', 'makrolid', 'difteri', 'pertusis'], warn: ['Bayi < 6 minggu: risiko stenosis pilorus; pilih azitromisin.'],
      reg: [
        { t: 'Infeksi umum', r: 'PO', per: 'day', lo: 30, hi: 50, div: 4, maxDay: 2000, f: '4× sehari', prep: [syr(200), cap(250), tab(500, 1)], src: ['msf:erythromycin-oral', 'alo:erythromycin'] },
        { t: 'Difteri', r: 'PO', lo: 10, hi: 15, max: 500, f: '4× sehari, 14 hari', prep: [syr(200), tab(500, 1)], src: ['ped:152', 'msf:erythromycin-oral'] },
        { t: 'Pertusis', r: 'PO', lo: 15, hi: 15, max: 500, f: '3× sehari, 7–14 hari', prep: [syr(200)], src: ['ped:155'], n: 'Batas 500 mg per kali diambil dari dosis difteri.' }] },
    { id: 'clarithromycin', name: 'Klaritromisin', kw: ['clarithromycin', 'makrolid', 'helicobacter'], warn: ['Memperpanjang QT; penghambat CYP3A4 kuat.'],
      reg: [{ t: 'Faringitis, sinusitis, otitis, pneumonia atipik', r: 'PO', a: [6, INF], lo: 7.5, hi: 7.5, max: 500, f: 'tiap 12 jam, 10 hari', prep: [syr(125), tab(250), tab(500)], src: ['fda:clarithromycin'] }] },
    { id: 'cotrimoxazole', name: 'Kotrimoksazol', kw: ['cotrimoxazole', 'bactrim', 'sulfametoksazol', 'trimetoprim', 'pcp'],
      warn: ['Semua angka dalam komponen trimetoprim (TMP). Rasio SMX:TMP = 5:1.', 'Hindari pada defisiensi G6PD dan alergi sulfa; tidak untuk < 4–6 minggu.'],
      reg: [
        { t: 'Tifoid sensitif, pertusis', r: 'PO', u: 'mg TMP', a: [1.5, INF], lo: 4, hi: 4, max: 160, f: '2× sehari, 14 hari', prep: [syr(40, 5, 'Sirup 200/40 mg per 5 ml'), tab(80), { ...tab(160), l: 'Tablet forte 800/160 mg' }], src: [COTRIM, 'ped:111', 'ped:155'] },
        { t: 'Pneumonia Pneumocystis, terapi', r: 'PO', u: 'mg TMP', lo: 10, hi: 10, max: 320, f: '2× sehari, 21 hari', prep: [syr(40, 5, 'Sirup 200/40 mg per 5 ml'), { ...tab(160), l: 'Tablet forte 800/160 mg' }], src: [COTRIM, 'ped:353'] },
        { t: 'Profilaksis (HIV, terpajan HIV)', r: 'PO', u: 'mg TMP', src: ['ped:359'], f: '1× sehari', prep: [syr(40, 5, 'Sirup 200/40 mg per 5 ml'), tab(80), { ...tab(160), l: 'Tablet forte 800/160 mg' }],
          bands: [{ w: [3, 6], fix: 20 }, { w: [6, 14], fix: 40 }, { w: [14, 25], fix: 80 }, { w: [25, 35], fix: 160 }], whyHeavy: 'BB ≥ 35 kg: 160 mg TMP 1× sehari (dosis dewasa).' }] },
    { id: 'metronidazole', name: 'Metronidazol', kw: ['metronidazole', 'flagyl', 'amuba', 'giardia', 'anaerob', 'tetanus'], warn: ['Hindari alkohol dan sediaan berisi alkohol.'],
      reg: [
        { t: 'Infeksi anaerob', r: 'PO', lo: 10, hi: 10, max: 500, f: '3× sehari', prep: [syr(125), tab(250), tab(500)], src: ['msf:metronidazole-oral'] },
        { t: 'Infeksi anaerob', r: 'IV', lo: 10, hi: 10, max: 500, f: 'tiap 8 jam, infus 30 menit', prep: [inj(5, 1, 'Infus 500 mg/100 ml')], src: ['msf:metronidazole-injectable', 'ped:112'] },
        { t: 'Amebiasis', r: 'PO', lo: 15, hi: 15, max: 500, f: '3× sehari, 5 hari (abses hati 5–10 hari)', prep: [syr(125), tab(250), tab(500)], src: ['msf:metronidazole-oral', 'ped:192'] },
        { t: 'Giardiasis', r: 'PO', lo: 30, hi: 30, max: 2000, f: '1× sehari, 3 hari', prep: [syr(125), tab(500)], src: ['msf:metronidazole-oral', 'ped:191'] },
        { t: 'Tetanus', r: 'IV', lo: 10, hi: 10, max: 400, f: 'tiap 8 jam, 7–10 hari', prep: [inj(5, 1, 'Infus 500 mg/100 ml')], src: ['ped:106'] }] },
    { id: 'ciprofloxacin', name: 'Siprofloksasin', kw: ['ciprofloxacin', 'kuinolon', 'shigella', 'disentri', 'isk'], warn: ['Bukan lini pertama pada anak; risiko tendon, sendi, dan QT. Pakai bila manfaat jelas.'],
      reg: [
        { t: 'Shigellosis', r: 'PO', lo: 15, hi: 15, max: 750, f: '2× sehari, 3 hari', prep: [tab(250), tab(500)], src: ['ped:192'] },
        { t: 'ISK, Pseudomonas', r: 'PO', lo: 10, hi: 20, max: 750, f: '2× sehari, 7 hari', prep: [tab(250), tab(500)], src: ['ped:257'] }] },
    { id: 'chloramphenicol', name: 'Kloramfenikol', kw: ['chloramphenicol', 'tifoid', 'colsancetine'], warn: ['Risiko supresi sumsum tulang dan anemia aplastik; periksa darah lengkap.', 'Tidak untuk bayi: sindrom bayi abu-abu.'],
      reg: [
        { t: 'Demam tifoid', r: 'PO', a: [12, INF], per: 'day', lo: 50, hi: 50, div: 4, maxDay: 2000, f: '4× sehari, 10–14 hari', prep: [syr(125), cap(250), cap(500)], src: ['alo:chloramphenicol'], n: 'Batas 2 g/hari dipasang KIDOSE (dosis dewasa lazim).' },
        { t: 'Infeksi berat', r: 'IV', src: ['msf:chloramphenicol-injectable'], prep: [inj(100, 1, 'Vial 1 g dalam 10 ml (100 mg/ml)')], bands: [{ a: [12, 13 * Y], lo: 25, hi: 25, max: 1000, f: 'tiap 8 jam' }, { a: [13 * Y, INF], fix: 1000, f: 'tiap 8 jam' }] }] },
    { id: 'thiamphenicol', name: 'Tiamfenikol', kw: ['thiamphenicol', 'tifoid', 'biothicol'], warn: ['Supresi sumsum tulang; periksa darah lengkap.'],
      reg: [{ t: 'Demam tifoid', r: 'PO', per: 'day', lo: 30, hi: 100, div: 4, maxDay: 3000, f: '3–4× sehari, 7–10 hari', prep: [syr(125), cap(500)], src: ['alo:thiamphenicol'], n: 'Rentang sumber lebar; umumnya 50 mg/kg/hari. Batas 3 g/hari dipasang KIDOSE.' }] },
    { id: 'doxycycline', name: 'Doksisiklin', kw: ['doxycycline', 'leptospirosis', 'riketsia', 'scrub typhus', 'kolera'], warn: ['< 8 tahun: hanya kur pendek bila manfaat jelas, misalnya riketsiosis.', 'Minum dengan banyak air, jangan langsung berbaring.'],
      reg: [
        { t: 'Leptospirosis, riketsiosis', r: 'PO', a: [8 * Y, INF], src: ['msf:doxycycline-oral', 'ped:473'], f: '2× sehari', prep: [cap(100), { ...tab(100), l: 'Tablet 100 mg' }], bands: [{ w: [0, 45], lo: 2, hi: 2.2, max: 100 }, { w: [45, INF], fix: 100 }], why: 'Default KIDOSE ≥ 8 tahun. Untuk riketsiosis berat usia berapa pun, konsultasikan 2,2 mg/kg 2× sehari.' },
        { t: 'Kolera', r: 'PO', a: [8 * Y, INF], lo: 4, hi: 4, max: 100, f: 'dosis tunggal', prep: [cap(100)], src: ['msf:doxycycline-oral'], n: 'Azitromisin lebih mudah pada anak kecil.' }] },
  ]);

  const DHP = [[0, 5.001, 1 / 3, '≤ 5 kg'], [5.001, 10.001, 0.5, '> 5–10 kg'], [10.001, 17.001, 1, '> 10–17 kg'], [17.001, 30.001, 1.5, '> 17–30 kg'], [30.001, 40.001, 2, '> 30–40 kg'], [40.001, 60.001, 3, '> 40–60 kg'], [60.001, 80.001, 4, '> 60–80 kg'], [80.001, INF, 5, '> 80 kg']];
  const PQ = [[6.001, 17.001, 0.25, '> 6–17 kg'], [17.001, 30.001, 0.5, '> 17–30 kg'], [30.001, 40.001, 0.75, '> 30–40 kg'], [40.001, INF, 1, '> 40 kg']];
  const bw = (t, wl0) => t.map(([lo, hi, fix, wl]) => ({ w: [lo, hi], fix, wl }));
  const KDT = [[5, 8, 1, '5–7 kg'], [8, 12, 2, '8–11 kg'], [12, 17, 3, '12–16 kg'], [17, 23, 4, '17–22 kg'], [23, 30, 5, '23–29 kg']];

  add('tbmalaria', [
    { id: 'kdtTB', name: 'OAT KDT anak', kw: ['kdt', 'fdc', 'tuberkulosis', 'tb', 'tbc', 'rhz', 'oat'],
      warn: ['Obesitas: pakai berat ideal. Naikkan dosis saat berat naik kelompok.', 'TB berat (meningitis, milier) perlu regimen lain dan steroid; rujuk ke pedoman nasional.'],
      reg: [
        { t: 'Fase intensif, RHZ 75/50/150', r: 'PO', u: 'tablet', bands: bw(KDT), f: '1× sehari, 2 bulan', src: ['alo-tb'], whyLight: 'BB < 5 kg: pakai obat lepasan, rujuk.', whyHeavy: 'BB ≥ 30 kg: pakai KDT dewasa.' },
        { t: 'Fase lanjutan, RH 75/50', r: 'PO', u: 'tablet', bands: bw(KDT), f: '1× sehari, 4 bulan', src: ['alo-tb'], whyLight: 'BB < 5 kg: pakai obat lepasan, rujuk.', whyHeavy: 'BB ≥ 30 kg: pakai KDT dewasa.' }] },
    { id: 'isoniazid', name: 'Isoniazid (INH)', kw: ['inh', 'tb', 'tpt', 'profilaksis tb'], warn: ['Hepatotoksik. Beri piridoksin pada gizi buruk, HIV, dan bayi ASI.'],
      reg: [{ t: 'TB aktif atau terapi pencegahan', r: 'PO', src: ['msf:isoniazid-h-oral', 'ped:174', 'ped:176'], f: '1× sehari, perut kosong', prep: [tab(100), tab(300)], bands: [{ w: [0, 30], lo: 7, hi: 15, tgt: 10, max: 300 }, { w: [30, INF], lo: 4, hi: 6, tgt: 5, max: 300 }] }] },
    { id: 'rifampicin', name: 'Rifampisin', kw: ['rifampicin', 'rimactane', 'tb', 'kusta'], warn: ['Hepatotoksik; penginduksi enzim kuat (ARV, antikonvulsan). Urine menjadi oranye.'],
      reg: [{ t: 'TB', r: 'PO', src: ['msf:rifampicin-r-oral', 'ped:174'], f: '1× sehari, perut kosong', prep: [cap(150), cap(300), cap(450)], bands: [{ w: [0, 30], lo: 15, hi: 15, max: 600 }, { w: [30, INF], lo: 10, hi: 10, max: 600 }] }] },
    { id: 'pyrazinamide', name: 'Pirazinamid', kw: ['pyrazinamide', 'pza', 'tb'], warn: ['Hepatotoksik; hiperurisemia.'],
      reg: [{ t: 'TB, fase intensif', r: 'PO', src: ['msf:pyrazinamide-z-oral'], f: '1× sehari', prep: [tab(500)], bands: [{ w: [0, 30], lo: 30, hi: 40, tgt: 35, max: 2000 }, { w: [30, INF], lo: 20, hi: 30, tgt: 25, max: 2000 }] }] },
    { id: 'ethambutol', name: 'Etambutol', kw: ['ethambutol', 'emb', 'tb'], warn: ['Neuritis optik: periksa visus dan buta warna. Sesuaikan pada gangguan ginjal.'],
      reg: [{ t: 'TB, fase intensif', r: 'PO', lo: 15, hi: 25, max: 1200, f: '1× sehari', prep: [tab(250), tab(500)], src: ['msf:ethambutol-e-oral'] }] },
    { id: 'dhp', name: 'DHP (dihidroartemisinin-piperakuin)', kw: ['dhp', 'malaria', 'act', 'falciparum', 'vivax', 'artemisinin'], warn: ['Memperpanjang QT.', 'Konfirmasi parasit sebelum terapi.'],
      reg: [{ t: 'Malaria tanpa komplikasi, tablet 40/320 mg', r: 'PO', u: 'tablet', bands: bw(DHP), f: '1× sehari, 3 hari', src: ['alo-malaria'] }] },
    { id: 'primaquine', name: 'Primakuin', kw: ['primaquine', 'malaria', 'vivax', 'radikal'], warn: ['Periksa G6PD sebelum kur 14 hari. Hemolisis pada defisiensi G6PD.'],
      reg: [
        { t: 'Falciparum, tablet 15 mg', r: 'PO', a: [6, INF], u: 'tablet', bands: bw(PQ), f: 'dosis tunggal, hari 1', src: ['alo-malaria'], whyLight: 'Tidak untuk BB ≤ 6 kg.' },
        { t: 'Vivax/ovale, tablet 15 mg', r: 'PO', a: [6, INF], u: 'tablet', bands: bw(PQ), f: '1× sehari, 14 hari', src: ['alo-malaria'], whyLight: 'Tidak untuk BB ≤ 6 kg.' }] },
    { id: 'artesunate', name: 'Artesunat injeksi', kw: ['artesunate', 'malaria berat', 'malaria serebral'], warn: ['Pantau hemolisis tertunda 1–4 minggu setelah terapi.'],
      reg: [{ t: 'Malaria berat', r: 'IV/IM', src: ['msf:artesunate-injectable'], f: 'jam 0, 12, 24, lalu 1× sehari; minimal 3 dosis', prep: [inj(10, 1, 'IV 10 mg/ml'), inj(20, 1, 'IM 20 mg/ml')], bands: [{ w: [6, 20], lo: 3, hi: 3 }, { w: [20, INF], lo: 2.4, hi: 2.4 }], whyLight: 'BB < 6 kg: konsultasikan ke spesialis.' }] },
  ]);
})(typeof self !== 'undefined' ? self : globalThis);
