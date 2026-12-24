# KIDOSE

Penghitung dosis obat anak untuk tenaga kesehatan di Indonesia. Isi berat dan usia; daftar obat langsung menampilkan dosis, batas maksimum, volume sediaan, dan sumbernya.

> Alat bantu hitung, bukan pengganti penilaian klinis. Baca [docs/DOSE-AUDIT.md](docs/DOSE-AUDIT.md) untuk cakupan audit dan angka yang belum terverifikasi.

## Menjalankan

Tidak ada build step. Buka `index.html`, atau sajikan foldernya lewat HTTPS supaya bisa dipasang dan dipakai offline.

```bash
python3 -m http.server 8000
```

```bash
node --test tests/*.test.js
```

## Struktur

| Berkas | Isi |
|---|---|
| `version.js` | Satu-satunya tempat nomor versi |
| `js/engine.js` | Mesin hitung murni; bentuk data obat dijelaskan di bagian atasnya |
| `js/drugs/*.js` | Data obat per kategori |
| `js/sources.js` | Daftar sumber dan tautannya |
| `js/app.js`, `css/app.css` | Antarmuka |
| `sw.js` | Penyimpanan offline |

## Mengubah atau menambah obat

1. Ubah data di `js/drugs/`. Setiap regimen wajib punya `src`, atau `unv: true` bila belum terverifikasi.
2. Naikkan `APP_VERSION` di `version.js` (`YYYY-MM-DD.N`). **Tanpa ini pemakai lama tidak menerima perubahan**, karena berkas disajikan dari cache per versi.
3. Berkas baru harus ditambahkan ke `index.html` dan daftar `FILES` di `sw.js`; tes akan gagal bila terlewat.
4. Jalankan tes.
