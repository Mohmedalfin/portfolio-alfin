# PRD 04 — Work & Project Showcase

**Tujuan:** proyek mudah dipindai dan mengundang dibuka.
**Bergantung pada:** 03 (`ProjectList`, `Footer`).

## Kebutuhan

| Modul | Perilaku | Ref |
|---|---|---|
| Header | `<h1>` dua baris | – |
| Filter kategori | Semua, API, Web App, Infrastructure, dengan jumlah; tersimpan di URL `?category=` | A19 |
| Pilihan tampilan | List / grid di desktop, disimpan di `localStorage`; di bawah 1024 px atau tanpa hover selalu grid | A19 |
| List | Judul, kategori, peran, tahun | A18 |
| Grid | 2 kolom (1 kolom <640 px), sampul, judul, kategori, tahun | gambar `scale 1.025` |
| Preview mengambang | Gambar mengikuti mouse; bergeser antarproyek | .4s muncul, A14 |
| Cursor badge | Lencana "View" menyusul lebih cepat dari gambar; cursor sistem tetap ada | A15 |
| Keyboard | Fokus pada baris menampilkan preview di posisi tetap | – |
| Navigasi | Tiap proyek berupa tautan asli ke `/work/:slug` dengan transisi | A3 |

Preview dan cursor memakai `gsap.quickTo`, satu `pointermove`, tanpa re-render, dan tidak bergantung pada refresh rate. Otomatis aktif juga pada daftar di Home.

Pergantian filter: item memudar .25s, isi diganti, masuk dari bawah; jumlah hasil diumumkan ke pembaca layar.

## Kriteria penerimaan

- [ ] Semua proyek dirender dari data; menambah satu entri data langsung muncul.
- [ ] URL dengan `?category=` menampilkan hasil yang benar; nilai tidak dikenal jatuh ke "Semua"; back bekerja.
- [ ] Preview dan cursor tidak muncul di perangkat sentuh maupun reduced motion.
- [ ] Preview hilang saat keluar daftar, saat scroll menjauh, dan saat pindah halaman.
- [ ] Gambar preview dimuat sebelum hover pertama tanpa memperlambat muat awal.
- [ ] Filter, pilihan tampilan, dan proyek bisa dipakai dengan keyboard.
