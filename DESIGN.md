---
name: KIDOSE
description: Lembar dosis untuk satu pasien anak
colors:
  paper: "oklch(1 0 0)"
  panel: "oklch(0.967 0.006 258)"
  ink: "oklch(0.23 0.022 262)"
  muted: "oklch(0.46 0.022 260)"
  line: "oklch(0.89 0.01 258)"
  calc: "oklch(0.42 0.2 264)"
  stop: "oklch(0.47 0.18 27)"
  care: "oklch(0.42 0.09 66)"
typography:
  family: "Atkinson Hyperlegible Next"
  body: "1rem/1.5"
  dose: "1.5rem/1.25, 700"
rounded:
  control: "6px"
---

# Desain KIDOSE

## Gagasan

Seluruh aplikasi adalah satu lembar dosis untuk satu pasien. Daftar obat itu sendiri hasilnya; membuka baris menampilkan rincian di tempat, tanpa modal.

## Warna

Strateginya hemat: netral dingin ditambah satu aksen yang punya arti.

| Token | Arti |
|---|---|
| `--calc` (biru kobalt) | Angka yang dihitung untuk pasien ini, tombol utama, dan fokus. Tidak untuk hiasan. |
| `--ink` | Data rujukan: nama, aturan, rentang infus per kg |
| `--stop` | Tidak boleh diberikan, input salah, tanda "Risiko tinggi" |
| `--care` | Peringatan, usia/berat belum diisi, belum terverifikasi |

Terang sebagai bawaan; tema gelap dipilih lewat tombol di kepala halaman, diingat per perangkat, dan tidak mengikuti sistem. Semua teks minimal 4,5:1 di kedua tema. Makna warna selalu disertai teks atau ikon.

## Tipografi

Satu keluarga huruf, Atkinson Hyperlegible Next, dipilih karena angka dan huruf yang mirip mudah dibedakan. Angka tabular di seluruh halaman, desimal koma. Skala tetap dalam rem.

## Tata letak

- Ponsel: strip pasien dan pencarian menempel di atas; kategori digeser mendatar.
- Desktop (≥ 56rem): kategori di rel kiri 220 px, daftar maksimal 760 px.
- Baris obat: nama kiri, dosis kanan, indikasi dan rute di bawahnya. Pemisah garis 1 px, tanpa kartu.

## Komponen

- **Isian**: label selalu terlihat, tinggi 44 px, tanpa contoh angka di dalam kotak berat supaya tidak disangka terisi.
- **Baris**: `button` dengan `aria-expanded`. Nilai kanan punya empat keadaan: aturan (hitam), terhitung (biru), menunggu data (kuning tua), dilarang (merah).
- **Ikon**: satu set SVG, garis 1,7. Tanpa emoji.
- **Gerak**: 160–200 ms, hanya untuk perubahan keadaan; mati saat `prefers-reduced-motion`.
