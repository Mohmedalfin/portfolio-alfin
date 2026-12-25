# PRD 05 — Project Detail

**Tujuan:** satu template studi kasus yang menceritakan masalah, peran, solusi, dan hasil.
**Bergantung pada:** 04. **Data:** `getProject(slug)`, `getNextProject(slug)`.

Referensi hampir tanpa narasi; proyek backend membutuhkan narasi dan diagram.

## Susunan

| # | Blok | Isi |
|---|---|---|
| 1 | Hero | Judul sangat besar, ringkasan satu kalimat |
| 2 | Informasi | Kategori, tahun, peran, tautan live/repo (disembunyikan bila `null`) |
| 3 | Gambar utama | Lebar penuh di atas warna tema proyek |
| 4 | Overview | Ringkasan dan masalah |
| 5 | Peran dan tanggung jawab | Daftar |
| 6 | Teknologi | Daftar teks, bukan deretan logo |
| 7 | Dokumentasi | Bagian berjudul; diagram dan contoh kode bila ada |
| 8 | Galeri | Gambar dengan caption, `loading="lazy"` |
| 9 | Hasil | Angka dan label (data dummy) |
| 10 | Proyek berikutnya | Judul besar, thumbnail mengintip, memutar dari akhir ke awal |

Blok tanpa data tidak dirender. Parallax ringan hanya pada media (A6); judul dan teks masuk dengan reveal (A4, A9).

## Kriteria penerimaan

- [ ] Kelima proyek dummy tampil dari satu komponen halaman tanpa percabangan per slug.
- [ ] Proyek dengan data minimal tidak meninggalkan judul kosong atau celah.
- [ ] Slug tidak dikenal menampilkan 404.
- [ ] Pindah ke proyek berikutnya me-reset scroll, animasi, dan trigger.
- [ ] Galeri tidak menimbulkan layout shift; gambar punya `alt` yang bermakna.
- [ ] Blok kode bisa digulir horizontal di mobile tanpa melebarkan halaman.
