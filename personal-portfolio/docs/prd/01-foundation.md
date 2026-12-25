# PRD 01 — Initialization & Foundation

**Tujuan:** kerangka proyek yang bisa dijalankan, semua route terbuka, dan fondasi desain serta data siap.
**Bergantung pada:** Phase 00 disetujui.

## Lingkup

1. Proyek Vite + React (JavaScript) di `personal-portfolio/`, `.gitignore`, `.nvmrc`, skrip `dev`, `build`, `preview`, `lint`.
2. ESLint, termasuk larangan impor `data/` di luar `services/`.
3. `styles/`: token, reset, dasar, tipografi fluid, grid, utilitas `visually-hidden`, `:focus-visible`.
4. Font Instrument Sans dan IBM Plex Mono: woff2 subset latin di `assets/fonts/` beserta berkas lisensi OFL, `font-display: swap`.
5. Data dummy lengkap sesuai [bentuk data](00-architecture.md#bentuk-data), dan `services/content.js`.
6. Foto potret pemilik; gambar placeholder buatan sendiri (SVG) untuk sampul dan galeri proyek.
7. Routing dengan loader, route lazy, `errorElement`, 404.
8. `RootLayout` (skip link, `<main>`), `ResponsiveImage`, `useMediaQuery`, `useReducedMotion`.
9. Halaman masih kerangka: `<h1>` dan data mentah secukupnya untuk membuktikan alur.

**Di luar lingkup:** menu, animasi, desain halaman.

## Kriteria penerimaan

Hasil pengujian 25 Desember 2026.

- [x] `npm install`, `dev`, `build`, `preview`, `lint` berjalan.
- [x] Enam route terbuka lewat URL langsung di `preview`; slug salah menampilkan 404.
- [x] Data tiap halaman datang dari loader; ESLint menolak impor `data/` dari komponen.
- [x] Tidak ada nilai warna mentah di CSS/JS di luar `tokens.css`, kecuali warna tema proyek di data (SVG, favicon, dan `theme-color` dikecualikan).
- [x] Font tersaji dari proyek sendiri, tanpa permintaan ke host lain.
- [x] Tidak ada scroll horizontal di 390 px (juga 810 dan 1440).
- [x] JavaScript awal ≤120 KB gzip (104 KB).

## Risiko

Berkas font diambil dari paket npm resmi; lisensinya harus ikut disimpan.
