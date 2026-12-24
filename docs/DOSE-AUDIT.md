# Audit dosis KIDOSE, 24 Desember 2026

Audit ini membandingkan angka dengan teks sumber. Audit ini **bukan** validasi klinis; seorang klinisi atau apoteker perlu meninjau data sebelum dipakai di samping pasien.

## Sumber yang dibaca

| Sumber | Dipakai untuk |
|---|---|
| MSF Paediatric Care 2024 (kode `ped:<halaman>`) | Sebagian besar dosis anak |
| MSF Essential Drugs (kode `msf:`) | Dosis per obat, rute, batas maksimum |
| Label FDA (kode `fda:`) | Obat yang tidak ada di MSF |
| Alomedika (kode `alo:`) | Obat dan sediaan khas Indonesia, TB, malaria |
| Surviving Sepsis Campaign anak 2020, konsensus vankomisin 2020 | Cairan dan vasopresor, vankomisin |

Setiap regimen di aplikasi menautkan sumbernya. **Tidak dibaca** karena tidak dapat dibuka: formularium IDAI, BNFC, lampiran dosis WHO Pocket Book, dokumen PALS/AHA.

## Kesalahan versi lama yang diperbaiki

### Kritis

| Obat | Versi lama | Sekarang |
|---|---|---|
| Epinefrin nebul (croup) | 0,05 ml/kg, kurang 10× | 0,5 mg/kg (0,5 ml/kg larutan 1 mg/ml), maks 5 mg |
| Morfin infus | Angka yang sudah dikali berat diberi label "mg/kgBB/jam" | mcg/kg/jam, dengan tabel ml/jam |
| Vitamin A campak | Dosis digandakan pada 2 hari | Dosis usia yang sama pada hari 1 dan 2 |

### Batas maksimum dan rentang

- Rentang terbalik pada berat besar (batas bawah lebih tinggi dari batas atas): vankomisin, metronidazol, meropenem, propranolol, fenitoin, fenobarbital, diazepam, morfin.
- Tanpa batas dewasa: paracetamol, ibuprofen, ampisilin, gentamisin, seftriakson, sefotaksim, amoksisilin-klavulanat, sefiksim, kotrimoksazol, klindamisin, midazolam, deksametason, metilprednisolon, ranitidin, furosemid, spironolakton, domperidon, CTM, ambroksol, besi.
- Paracetamol: batas 90 menjadi 60 mg/kg/hari; dosis IV dibedakan menurut berat.

### Indikasi, usia, dan lama

| Obat | Perbaikan |
|---|---|
| Tramadol | Diblokir < 12 tahun |
| Montelukast | 5 mg sampai 14 tahun, 10 mg mulai 15 tahun |
| Oralit Rencana B | 75 ml/kg dalam 4 jam (dulu 3 jam) |
| Rencana C | Dibedakan < 12 bulan dan ≥ 12 bulan |
| Cairan rumatan | Isotonik (D5-RL atau D5-NaCl 0,9%), bukan hipotonik |
| Resusitasi | Menurut jenis syok, bukan 20 ml/kg untuk semua |
| Hipoglikemia | D10 2 ml/kg; D40/D50 tidak lagi langsung |
| Metilprednisolon | Pulse untuk asma dihapus |
| Vankomisin | Target AUC 400–600, bukan trough 15–20 |
| Meropenem | 20 mg/kg untuk infeksi umum, 40 mg/kg untuk meningitis |
| Domperidon | 0,25 mg/kg dengan peringatan QT dan status lisensi |
| Digoksin | Kelompok usia diperbaiki; volume digitalisasi ditampilkan per tahap |
| Albendazol, mebendazol | Batas usia dan berat ditambahkan; indikasi keliru dihapus |

## Belum terverifikasi

Regimen berikut diberi label di aplikasi:

| Regimen | Alasan |
|---|---|
| Atropin untuk bradikardia | Dokumen PALS tidak terbuka |
| Amiodaron | Dokumen PALS tidak terbuka |
| Natrium bikarbonat | Sumber MSF hanya memuat komposisi |
| Ketamin sedasi prosedur | Hanya abstrak pedoman ACEP 2011 yang terbaca |
| Ranitidin IV | Tidak ada dosis anak di sumber yang dibaca |
| Kaptopril | Label FDA menyatakan keamanan anak belum ditetapkan |

Kekuatan sediaan (sirup, tablet, ampul) berasal dari pengetahuan umum pasar Indonesia, bukan dari sumber di atas.

## Batas yang ditetapkan KIDOSE sendiri

Sumber tidak memberi angka mutlak untuk ini. Tujuannya mencegah dosis anak melampaui dosis dewasa lazim: gentamisin 400 mg, bolus cairan 1000 ml, oralit Rencana B 4 liter, NaCl 3% 250 ml, manitol 100 g, kloramfenikol oral 2 g/hari, tiamfenikol 3 g/hari, nalokson 400 mcg per kali, NAC setara 110 kg, spironolakton 50 mg, propranolol aritmia awal 160 mg/hari, digoksin, levotiroksin 200 mcg/hari, hidrokortison syok 100 mg.

## Sumber saling berbeda

| Obat | Perbedaan | Pilihan KIDOSE |
|---|---|---|
| Ketorolac | FDA: belum ditetapkan < 17 tahun; rumah sakit anak memakai 0,5 mg/kg | Ditampilkan dengan label off-label |
| Domperidon | EMA/MHRA: tidak lagi dilisensikan < 12 tahun atau < 35 kg | Dosis lama tetap ada, ditandai off-label |
| Bromheksin | BPOM ≥ 2 tahun; TGA tidak menganjurkan < 6 tahun | Ditampilkan dengan peringatan |
| Albendazol 12–23 bulan | WHO 200 mg; MSF 400 mg bila ≥ 10 kg | 200 mg |
| Nistatin | MSF 1 ml; FDA 2 ml bayi, 4–6 ml anak | Rentang menurut usia |
| Sindrom nefrotik | MSF maks 80 mg | 80 mg, dengan catatan protokol setempat |
| Paracetamol IV < 10 kg | 10 mg/kg per kali, tetapi maks 30 mg/kg/hari | 7,5 mg/kg tiap 6 jam |

## Obat yang ditambahkan

| Kategori | Obat |
|---|---|
| Emergensi | Norepinefrin, Amiodaron, Flumazenil, Asam traneksamat, Asetilsistein IV |
| Demam & nyeri | Asam mefenamat, Kodein |
| Kejang & sedasi | Asam valproat, Karbamazepin |
| Antibiotik | Amoksisilin, Ampisilin-sulbaktam, Amikasin, Seftazidim, Sefazolin, Sefadroksil, Sefaleksin, Sefuroksim aksetil, Kloksasilin, Fenoksimetilpenisilin, Benzatin penisilin G, Benzilpenisilin (penisilin G), Eritromisin, Klaritromisin, Siprofloksasin, Kloramfenikol, Tiamfenikol, Doksisiklin |
| TB & malaria | OAT KDT anak, Isoniazid (INH), Rifampisin, Pirazinamid, Etambutol, DHP (dihidroartemisinin-piperakuin), Primakuin, Artesunat injeksi |
| Cairan & elektrolit | Kalium klorida oral, NaCl 3%, Manitol 20% |
| Napas | Budesonid nebul, Bromheksin |
| Kortikosteroid | Prednison / prednisolon, Hidrokortison |
| Antihistamin | Loratadin, Desloratadin, Difenhidramin |
| Saluran cerna | Dimenhidrinat, Lansoprazol, Famotidin, Laktulosa, Bisakodil, Racecadotril, Simetikon |
| Jamur, parasit, virus | Oseltamivir, Griseofulvin, Ivermektin, Permetrin 5% krim |
| Jantung & diuretik | Amlodipin |
| Vitamin, darah, hormon | Zinc, Vitamin K1 (fitomenadion), Levotiroksin, Kafein sitrat |
