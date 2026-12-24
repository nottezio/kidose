(function (root) {
  'use strict';
  const { add, prep: { syr, drop, inj, liq, tab, cap, vial, sup }, Y, INF } = root.KIDOSE;

  add('napas', [
    { id: 'salbutamol', name: 'Salbutamol', kw: ['ventolin', 'albuterol', 'nebulisasi', 'asma', 'bronkodilator', 'hiperkalemia'], warn: ['Takikardia, tremor, hipokalemia. Serangan berat: beri steroid dalam 1 jam pertama.'],
      reg: [
        { t: 'Serangan asma', r: 'Nebul', a: [1, INF], bands: [{ a: [1, 6 * Y], fix: 2.5 }, { a: [6 * Y, INF], fix: 5 }], f: 'tiap 20 menit sampai 3×, lalu sesuai respons', prep: [liq('Nebul unit 2,5 mg/2,5 ml', 2.5, 2.5)], src: ['ped:158', 'msf:salbutamol-albuterol-nebuliser-solution'], n: 'Sumber memakai batas ≤ 5 dan > 5 tahun. Dorong dengan oksigen 6–8 L/menit.' },
        { t: 'Serangan asma, inhaler + spacer', r: 'MDI', u: 'semprot', bands: [{ w: [0, 10.001], fix: [4, 8], wl: '≤ 10 kg' }, { w: [10.001, INF], fix: 10, wl: '> 10 kg' }], f: 'satu per satu, tiap 20 menit sampai 3×', src: ['ped:158'], n: '100 mcg per semprot.' },
        { t: 'Bila sesak', r: 'MDI', a: [5 * Y, INF], u: 'semprot', fix: 4, f: 'bila perlu, maks 4× sehari', src: ['ped:163'] },
        { t: 'Sirup/tablet', r: 'PO', bands: [{ a: [2 * Y, 6 * Y], lo: 0.1, hi: 0.1, max: 2, f: '3× sehari' }, { a: [6 * Y, 12 * Y], fix: 2, f: '3–4× sehari' }, { a: [12 * Y, INF], fix: [2, 4], f: '3–4× sehari' }], prep: [syr(2), tab(2, 4), tab(4, 4)], src: ['fda:salbutamol_po', 'alo:salbutamol'], n: 'Inhalasi lebih efektif dan lebih sedikit efek samping.' }] },
    { id: 'ipratropium', name: 'Ipratropium', kw: ['atrovent', 'combivent', 'nebulisasi', 'asma'], warn: ['Hindari kontak dengan mata.'],
      reg: [
        { t: 'Serangan asma berat, bersama salbutamol', r: 'Nebul', a: [1, INF], bands: [{ a: [1, 6 * Y], fix: 0.25 }, { a: [6 * Y, INF], fix: 0.5 }], f: 'tiap 20 menit, 3× pada jam pertama', prep: [liq('Larutan 0,25 mg/ml', 0.25)], src: ['ped:158', 'msf:ipratropium-bromide-nebuliser-solution'], n: 'Sumber memakai batas ≤ 5 dan > 5 tahun.' },
        { t: 'Inhaler + spacer', r: 'MDI', u: 'semprot', a: [1, INF], fix: 4, f: 'tiap 20 menit sampai 3×', src: ['ped:158'] }] },
    { id: 'budesonide', name: 'Budesonid nebul', kw: ['pulmicort', 'budesonide', 'ics', 'asma', 'steroid inhalasi'], warn: ['Bukan pereda serangan akut. Cuci muka dan mulut setelah nebul.'],
      reg: [{ t: 'Pengendali asma', r: 'Nebul', a: [12, 9 * Y], fix: [0.25, 0.5], maxDay: 1, f: '0,25 mg 2× sehari atau 0,5 mg 1× sehari; maks 0,5 mg 2× sehari', prep: [liq('Respule 0,5 mg/2 ml', 0.5, 2), liq('Respule 0,25 mg/2 ml', 0.25, 2)], src: ['fda:budesonide'] }] },
    { id: 'ambroxol', name: 'Ambroksol', kw: ['mukolitik', 'batuk', 'mucos', 'mucopect'], warn: ['Bukti manfaat pada anak lemah. Tidak dianjurkan < 2 tahun.', 'Reaksi kulit berat pernah dilaporkan; hentikan bila timbul ruam.'],
      reg: [{ t: 'Batuk berdahak', r: 'PO', prep: [syr(15), syr(30), tab(30)], src: ['alo:ambroxol'], bands: [{ a: [2 * Y, 6 * Y], fix: 7.5, f: '3× sehari' }, { a: [6 * Y, 12 * Y], fix: 15, f: '2–3× sehari' }, { a: [12 * Y, INF], fix: 30, maxDay: 120, f: '2–3× sehari' }] }] },
    { id: 'bromhexine', name: 'Bromheksin', kw: ['bromhexine', 'bisolvon', 'mukolitik', 'batuk'], warn: ['Sumber berbeda pendapat untuk < 6 tahun: BPOM membolehkan mulai 2 tahun, TGA Australia tidak menganjurkan.'],
      reg: [{ t: 'Batuk berdahak', r: 'PO', prep: [syr(4), tab(8)], src: ['alo:bromhexine'], bands: [{ a: [2 * Y, 6 * Y], fix: 4, f: '2× sehari' }, { a: [6 * Y, 12 * Y], fix: 8, f: '3× sehari' }, { a: [12 * Y, INF], fix: [8, 16], f: '3× sehari' }] }] },
    { id: 'montelukast', name: 'Montelukast', kw: ['singulair', 'asma', 'rinitis alergi', 'ltra'], warn: ['Peringatan FDA: perubahan perilaku, mimpi buruk, ide bunuh diri. Edukasi keluarga.'],
      reg: [{ t: 'Asma (≥ 12 bulan), rinitis alergi', r: 'PO', src: ['fda:montelukast', 'ped:163'], f: '1× sehari malam', bands: [{ a: [6, 6 * Y], fix: 4, n: 'Untuk asma, label mulai 12 bulan; usia 6–11 bulan hanya rinitis alergi perenial.' }, { a: [6 * Y, 15 * Y], fix: 5 }, { a: [15 * Y, INF], fix: 10 }], prep: [{ ...tab(4, 1), l: 'Granul/kunyah 4 mg' }, { ...tab(5, 1), l: 'Tablet kunyah 5 mg' }, tab(10, 1)] }] },
  ]);

  add('steroid', [
    { id: 'dexamethasone', name: 'Deksametason', kw: ['dexamethasone', 'croup', 'asma', 'steroid', 'kalmethasone'], warn: ['Lebih dari 10–14 hari: turunkan bertahap.'],
      reg: [
        { t: 'Croup', r: 'PO/IM/IV', lo: 0.15, hi: 0.6, max: 16, f: 'dosis tunggal', prep: [inj(5), tab(0.5), tab(0.75)], src: ['ped:132', 'ped:133', 'msf-croup'], n: 'Sedang–berat atau sulit kontrol: 0,6 mg/kg.' },
        { t: 'Serangan asma', r: 'PO/IM/IV', lo: 0.3, hi: 0.6, max: 16, f: '1× sehari, 2 hari', prep: [inj(5), tab(0.5)], src: ['ped:159', 'ped:160'], n: 'Serangan berat: 0,6 mg/kg.' },
        { t: 'Reaksi alergi atau inflamasi berat', r: 'IV/IM', lo: 0.15, hi: 0.6, max: 16, f: '1× sehari', prep: [inj(5)], src: ['msf:dexamethasone-injectable'] },
        { t: 'Difteri dengan obstruksi, dosis awal', r: 'IV', lo: 0.6, hi: 0.6, max: 10, f: 'lalu 0,1 mg/kg tiap 6 jam', prep: [inj(5)], src: ['ped:153'] }] },
    { id: 'prednison', name: 'Prednison / prednisolon', kw: ['prednisone', 'prednisolone', 'asma', 'sindrom nefrotik', 'steroid'], warn: ['Kur > 10 hari: turunkan bertahap. Tunda vaksin hidup pada dosis ≥ 2 mg/kg/hari.'],
      reg: [
        { t: 'Serangan asma', r: 'PO', src: ['ped:159', 'ped:160'], lo: 1, hi: 2, max: 60, f: '1× sehari, 3–5 hari', prep: [tab(5), syr(5)], n: 'Sedang: 1–2 mg/kg, maks 40 mg. Berat: 2 mg/kg, maks 60 mg.' },
        { t: 'Sindrom nefrotik, induksi', r: 'PO', lo: 2, hi: 2, max: 80, f: '1× sehari pagi, ≥ 4 minggu', prep: [tab(5)], src: ['ped:263'], n: 'Setara 60 mg/m². Protokol IDAI membatasi 60 mg/hari; sesuaikan dengan protokol setempat.' },
        { t: 'Sindrom nefrotik, alternating', r: 'PO', lo: 1.5, hi: 1.5, max: 40, f: 'selang sehari, pagi', prep: [tab(5)], src: ['ped:263'] },
        { t: 'Inflamasi umum', r: 'PO', per: 'day', lo: 0.5, hi: 2, div: 1, maxDay: 80, f: '1× sehari pagi atau dibagi 2', prep: [tab(5), syr(5)], src: ['msf:prednisolone-and-prednisone-oral'] }] },
    { id: 'methylpred', name: 'Metilprednisolon', kw: ['methylprednisolone', 'medrol', 'steroid'], warn: ['Pulse 10–30 mg/kg hanya untuk indikasi spesialistik (misalnya lupus, penolakan graft), bukan asma.'],
      reg: [{ t: 'Asma tak terkontrol, inflamasi', r: 'PO/IV', per: 'day', lo: 1, hi: 2, div: 2, maxDay: 60, f: '2× sehari', prep: [tab(4), tab(8), tab(16), inj(62.5, 1, 'Vial 125 mg/2 ml')], src: ['fda:methylpred'], n: 'Batas 60 mg/hari mengikuti praktik asma.' }] },
    { id: 'hydrocortisone', name: 'Hidrokortison', kw: ['hydrocortisone', 'solu-cortef', 'anafilaksis', 'krisis adrenal', 'asma'], warn: ['Pada anafilaksis tidak menggantikan epinefrin.'],
      reg: [
        { t: 'Asma berat, reaksi alergi berat', r: 'IV', src: ['msf:hydrocortisone-injectable', 'ped:159'], f: 'tiap 6–8 jam', prep: [inj(50, 1, 'Vial 100 mg/2 ml')], bands: [{ a: [1, 12 * Y], lo: 4, hi: 4, max: 100 }, { a: [12 * Y, INF], fix: [100, 200] }] },
        { t: 'Syok dengan dugaan insufisiensi adrenal', r: 'IV', lo: 2, hi: 2, max: 100, f: 'dosis awal, lalu 1 mg/kg tiap 6 jam', prep: [inj(50, 1, 'Vial 100 mg/2 ml')], src: ['ped:40'], n: 'Batas 100 mg dipasang KIDOSE. Krisis adrenal terbukti: ikuti protokol endokrin (50–100 mg/m²).' }] },
  ]);

  add('alergi', [
    { id: 'cetirizine', name: 'Setirizin', kw: ['cetirizine', 'ozen', 'urtikaria', 'rinitis alergi', 'antihistamin'], warn: ['Turunkan dosis pada gangguan ginjal.'],
      reg: [{ t: 'Rinitis alergi, urtikaria', r: 'PO', src: ['fda:cetirizine'], prep: [syr(5), drop(10), tab(10)], bands: [{ a: [6, 2 * Y], fix: 2.5, f: '1× sehari (≥ 12 bulan boleh 2×)' }, { a: [2 * Y, 6 * Y], fix: [2.5, 5], maxDay: 5, f: '1× sehari, atau 2,5 mg 2×' }, { a: [6 * Y, INF], fix: [5, 10], maxDay: 10, f: '1× sehari' }] }] },
    { id: 'loratadine', name: 'Loratadin', kw: ['loratadine', 'claritin', 'antihistamin', 'alergi'], warn: [],
      reg: [{ t: 'Rinitis alergi, urtikaria', r: 'PO', a: [2 * Y, INF], f: '1× sehari', src: ['msf:loratadine-oral'], prep: [syr(5), tab(10)], bands: [{ w: [0, 30], fix: 5 }, { w: [30, INF], fix: 10 }] }] },
    { id: 'desloratadine', name: 'Desloratadin', kw: ['desloratadine', 'aerius', 'antihistamin', 'alergi'], warn: [],
      reg: [{ t: 'Rinitis alergi, urtikaria', r: 'PO', f: '1× sehari', src: ['fda:desloratadine'], prep: [syr(2.5), tab(5)], bands: [{ a: [6, 12], fix: 1 }, { a: [12, 6 * Y], fix: 1.25 }, { a: [6 * Y, 12 * Y], fix: 2.5 }, { a: [12 * Y, INF], fix: 5 }] }] },
    { id: 'ctm', name: 'Klorfeniramin (CTM)', kw: ['chlorpheniramine', 'ctm', 'antihistamin', 'alergi', 'pilek'], warn: ['Menyebabkan kantuk. Tidak untuk < 2 tahun; banyak obat flu kombinasi sudah berisi CTM.'],
      reg: [{ t: 'Alergi, urtikaria', r: 'PO', src: ['alo:chlorpheniramine-maleat', 'fda:chlorphen'], f: 'tiap 4–6 jam', prep: [tab(4, 4), syr(2)], x: [4, 6], bands: [{ a: [2 * Y, 6 * Y], fix: 1, maxDay: 6 }, { a: [6 * Y, 12 * Y], fix: 2, maxDay: 12 }, { a: [12 * Y, INF], fix: 4, maxDay: 24 }] }] },
    { id: 'diphenhydramine', name: 'Difenhidramin', kw: ['diphenhydramine', 'delladryl', 'antihistamin', 'distonia'], warn: ['Menyebabkan kantuk. Label FDA: 2–5 tahun hanya dengan arahan dokter; < 2 tahun jangan.'],
      reg: [{ t: 'Alergi', r: 'PO', src: ['alo:diphenhydramine', 'fda:diphenhydramine'], f: 'tiap 4–6 jam', x: [4, 6], prep: [syr(12.5), cap(25)], bands: [{ a: [2 * Y, 6 * Y], fix: 6.25, maxDay: 37.5 }, { a: [6 * Y, 12 * Y], fix: [12.5, 25], maxDay: 150 }, { a: [12 * Y, INF], fix: [25, 50], maxDay: 300 }] }] },
  ]);

  add('cerna', [
    { id: 'ondansetron', name: 'Ondansetron', kw: ['narfoz', 'zofran', 'muntah', 'antiemetik'], warn: ['Memperpanjang QT; koreksi kalium dan magnesium dulu.'],
      reg: [
        { t: 'Muntah pada gastroenteritis', r: 'PO', a: [6, INF], lo: 0.1, hi: 0.15, max: 8, f: 'dosis tunggal, lalu oralit', prep: [syr(4), tab(4), tab(8)], src: ['ped:188'], n: 'Singkirkan abdomen akut dan gangguan elektrolit dulu.' },
        { t: 'Mual muntah', r: 'IV', lo: 0.1, hi: 0.1, max: 4, f: 'tiap 8 jam bila perlu, maks 3×/hari', prep: [inj(2)], src: ['msf:ondansetron-injectable'] },
        { t: 'Kemoterapi', r: 'PO', src: ['fda:ondansetron'], prep: [tab(4), tab(8)], bands: [{ a: [4 * Y, 12 * Y], fix: 4, f: '3× sehari' }, { a: [12 * Y, INF], fix: 8, f: '2× sehari' }] }] },
    { id: 'domperidone', name: 'Domperidon', kw: ['vometa', 'motilium', 'muntah', 'antiemetik'], warn: ['Sejak 2019 tidak lagi dilisensikan di Eropa/UK untuk < 12 tahun atau < 35 kg karena tidak terbukti efektif. Untuk gastroenteritis pilih ondansetron.', 'Memperpanjang QT; jangan bersama makrolid atau azol. Maksimal 1 minggu.'],
      reg: [
        { t: 'Mual muntah, ≥ 12 tahun dan ≥ 35 kg', r: 'PO', a: [12 * Y, INF], w: [35, INF], fix: 10, maxDay: 30, f: 'sampai 3× sehari', prep: [tab(10), syr(5)], src: ['ema-domperidone', 'mhra-domperidone'] },
        { t: 'Dosis lama < 35 kg (off-label)', r: 'PO', w: [0, 35], lo: 0.25, hi: 0.25, f: 'sampai 3× sehari', prep: [syr(5)], src: ['ema-domperidone', 'alo:domperidone'], n: 'Hanya bila tidak ada pilihan lain dan manfaat jelas.' }] },
    { id: 'dimenhydrinate', name: 'Dimenhidrinat', kw: ['antimo', 'mabuk perjalanan', 'dimenhydrinate'], warn: ['Menyebabkan kantuk.'],
      reg: [{ t: 'Mabuk perjalanan', r: 'PO', src: ['alo:dimenhydrinate'], f: 'tiap 6–8 jam; dosis pertama 30–60 menit sebelum berangkat', x: [3, 4], prep: [tab(50, 4)], bands: [{ a: [2 * Y, 6 * Y], fix: [12.5, 25], maxDay: 75 }, { a: [6 * Y, 12 * Y], fix: [25, 50], maxDay: 150 }] }] },
    { id: 'omeprazole', name: 'Omeprazol', kw: ['omeprazole', 'ppi', 'gerd', 'tukak'], warn: ['Refluks fisiologis bayi tidak memerlukan PPI.'],
      reg: [
        { t: 'GERD, esofagitis', r: 'PO', f: '1× sehari pagi, sebelum makan', src: ['msf:omeprazole-oral', 'ped:67'], prep: [cap(20)], bands: [{ w: [0, 5], lo: 0.7, hi: 1.4 }, { w: [5, 10], fix: 5 }, { w: [10, 20], fix: 10 }, { w: [20, INF], fix: 20 }], n: 'Buka kapsul dan larutkan granul utuh untuk dosis kecil; jangan digerus.' },
        { t: 'Tidak bisa oral', r: 'IV', lo: 0.5, hi: 0.5, max: 40, f: '1× sehari, pelan 5 menit', prep: [inj(4, 1, 'Vial 40 mg dalam 10 ml (4 mg/ml)')], src: ['ped:67', 'msf:omeprazole-injectable'] }] },
    { id: 'lansoprazole', name: 'Lansoprazol', kw: ['lansoprazole', 'ppi', 'gerd'], warn: ['Tidak terbukti efektif pada GERD < 1 tahun.'],
      reg: [{ t: 'GERD, esofagitis erosif', r: 'PO', src: ['fda:lansoprazole'], f: '1× sehari, sebelum makan, maks 12 minggu', prep: [cap(30)], bands: [{ a: [12, 12 * Y], w: [0, 30.001], fix: 15, wl: '≤ 30 kg' }, { a: [12, 12 * Y], w: [30.001, INF], fix: 30, wl: '> 30 kg' }, { a: [12 * Y, INF], fix: [15, 30], n: 'GERD 15 mg; esofagitis erosif 30 mg.' }] }] },
    { id: 'ranitidine', name: 'Ranitidin', kw: ['ranitidine', 'zantac', 'h2', 'tukak'], warn: ['Pernah ditarik karena cemaran NDMA. Cek status edar BPOM; PPI atau famotidin umumnya lebih dipilih.'],
      reg: [
        { t: 'Tukak, GERD', r: 'PO', lo: 2, hi: 4, max: 150, f: '2× sehari', prep: [tab(150), syr(75)], src: ['fda:ranitidine'] },
        { t: 'Tidak bisa oral', r: 'IV', lo: 1, hi: 1, max: 50, f: 'tiap 6–8 jam, pelan', prep: [inj(25)], unv: true }] },
    { id: 'famotidine', name: 'Famotidin', kw: ['famotidine', 'h2', 'gerd'], warn: ['Turunkan dosis pada gangguan ginjal.'],
      reg: [{ t: 'GERD', r: 'PO', src: ['alo:famotidine'], prep: [tab(20), tab(40)], bands: [{ a: [1, 3], lo: 0.5, hi: 0.5, f: '1× sehari' }, { a: [3, INF], lo: 0.5, hi: 0.5, max: 40, f: '2× sehari' }] }] },
    { id: 'sucralfate', name: 'Sukralfat', kw: ['sucralfate', 'inpepsa', 'tukak'], warn: ['Label FDA: keamanan dan efektivitas pada anak belum ditetapkan. Mengikat obat lain; beri jarak 2 jam.'],
      reg: [{ t: 'Tukak lambung/duodenum', r: 'PO', a: [15 * Y, INF], fix: 1000, f: '4× sehari, perut kosong', prep: [syr(500), tab(500, 1)], src: ['alo:sukralfat', 'fda:sucralfate'], why: 'Sumber yang dibaca tidak memberi dosis untuk < 15 tahun.' }] },
    { id: 'lactulose', name: 'Laktulosa', kw: ['lactulose', 'dulcolactol', 'konstipasi', 'sembelit'], warn: ['Kontraindikasi: obstruksi usus, galaktosemia. Mulai bekerja 1–2 hari.'],
      reg: [{ t: 'Konstipasi', r: 'PO', u: 'ml', src: ['msf:lactulose-oral'], f: 'per hari, sirup 3,3 g/5 ml', bands: [{ a: [1, 12], fix: 5 }, { a: [12, 7 * Y], fix: [5, 10] }, { a: [7 * Y, 15 * Y], fix: [10, 15] }, { a: [15 * Y, INF], fix: [15, 45] }] }] },
    { id: 'bisacodyl', name: 'Bisakodil', kw: ['bisacodyl', 'dulcolax', 'konstipasi'], warn: ['Hanya jangka pendek. Umumnya dihindari < 6 tahun. Jangan pada nyeri perut yang belum jelas.'],
      reg: [
        { t: 'Konstipasi', r: 'PO', src: ['alo:bisacodyl'], f: '1× sehari malam, telan utuh', prep: [tab(5, 1)], bands: [{ a: [3 * Y, 12 * Y], fix: [5, 10] }, { a: [12 * Y, INF], fix: [5, 15] }] },
        { t: 'Konstipasi', r: 'PR', src: ['alo:bisacodyl'], f: '1× sehari', prep: [sup([5, 10])], bands: [{ a: [6, 2 * Y], fix: 5 }, { a: [2 * Y, 12 * Y], fix: [5, 10] }, { a: [12 * Y, INF], fix: 10 }] }] },
    { id: 'racecadotril', name: 'Racecadotril', kw: ['hidrasec', 'diare', 'antisekresi'], warn: ['Pelengkap oralit dan zinc, bukan pengganti. Jangan pada disentri.'],
      reg: [{ t: 'Diare akut cair', r: 'PO', a: [3, INF], lo: 1.5, hi: 1.5, max: 100, f: 'tiap 8 jam, maks 7 hari', src: ['alo:racecadotril'], n: 'Sachet 10 mg untuk BB < 13 kg, sachet 30 mg untuk ≥ 13 kg.' }] },
    { id: 'simethicone', name: 'Simetikon', kw: ['simethicone', 'kembung', 'kolik', 'dimetikon'], warn: ['Bukti manfaat untuk kolik lemah.'],
      reg: [{ t: 'Kembung', r: 'PO', src: ['alo:simethicone', 'fda:simethicone'], f: 'setelah makan dan sebelum tidur', prep: [drop(100)], bands: [{ a: [1, 2 * Y], fix: 20, maxDay: 240 }, { a: [2 * Y, 12 * Y], fix: 40, maxDay: 480 }, { a: [12 * Y, INF], fix: [40, 125], maxDay: 500 }] }] },
  ]);
})(typeof self !== 'undefined' ? self : globalThis);
