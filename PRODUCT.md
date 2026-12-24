<!-- impeccable:product-schema 1 -->
# KIDOSE

Status fakta: **[repo]** terlihat dari kode, **[diminta]** dari permintaan pemilik, **[asumsi]** disimpulkan dan belum dikonfirmasi pemilik.

## Platform

web

Halaman statis, bisa dipasang sebagai PWA dan dipakai tanpa sinyal. Tidak ada build step dan tidak ada server. **[asumsi]** untuk PWA/offline; versi lama memakai CDN dan mati saat offline.

## Users

Dokter, dokter internsip, perawat, dan apoteker di Indonesia yang menghitung dosis anak. **[repo]** (gerbang masuk meminta konfirmasi tenaga medis.)
Pemakaian utama di ponsel, satu tangan, di IGD, bangsal, atau puskesmas yang terang; sesekali di komputer poli. **[asumsi]**

## Product Purpose

Dari berat dan usia satu anak, tunjukkan dosis yang sudah dihitung, sudah dibatasi maksimum, dan sudah diterjemahkan ke volume atau tablet, beserta sumbernya.

## Operating Context

- Satu pasien pada satu waktu; berat diisi dulu, lalu obat dicari. **[repo]**
- Kesalahan 10 kali lipat adalah kegagalan terburuk. Satuan dan desimal harus terbaca sekilas.
- Bahasa antarmuka: Indonesia, istilah klinis baku. Desimal memakai koma.

## Capabilities and Constraints

- 125 obat dan cairan; dosis per kali, per hari, volume, tablet, laju infus.
- Batas usia, berat, maksimum per kali dan per hari ditegakkan oleh mesin, bukan oleh teks.
- Regimen tanpa sumber yang bisa dibuka diberi label "Belum terverifikasi".
- Tidak menyimpan atau mengirim data pasien.
- Hanya untuk tenaga kesehatan; tidak menggantikan penilaian klinis. Gerbang konfirmasi dan disclaimer wajib tetap ada. **[repo]**

## Evidence

Rincian audit dosis dan daftar sumber: `docs/DOSE-AUDIT.md`. Tidak ada uji pemakai atau validasi klinis formal; jangan menyatakan sebaliknya.

## Principles

1. Angka untuk pasien ini lebih dulu, rujukan sesudahnya.
2. Menolak menghitung lebih baik daripada menebak.
3. Setiap angka punya sumber yang bisa dibuka.
4. Familier mengalahkan unik: pengguna sedang terburu-buru.

## Accessibility

WCAG 2.1 AA. Target sentuh minimal 44 px, bisa dipakai penuh dengan keyboard, informasi tidak hanya dibedakan lewat warna, menghormati `prefers-reduced-motion`. Tema terang/gelap dipilih manual.
