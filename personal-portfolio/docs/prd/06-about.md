# PRD 06 — About

**Tujuan:** cerita editorial tentang orang, keahlian, dan cara kerja, dengan sesedikit mungkin card.
**Bergantung pada:** 03 (`Footer`, `ContactCta`, `WordReveal`). **Data:** `getAbout()`.

## Susunan

| # | Blok | Komposisi |
|---|---|---|
| 1 | Header | `<h1>` dua baris, garis |
| 2 | Perkenalan | Teks kecil ±35% + foto ±65% |
| 3 | Profil profesional | Paragraf besar, narasi |
| 4 | Area minat / layanan | 3 kolom bernomor di atas garis |
| 5 | Pengalaman | Daftar baris: periode, organisasi, peran |
| 6 | Pendidikan | Daftar baris dengan pola yang sama |
| 7 | Keahlian | Kelompok teks, disertai proyek tempat dipakai |
| 8 | CTA kontak dan footer | komponen bersama |

Pengalaman dan pendidikan memakai satu komponen daftar. Gerak: reveal (A8, A9), pergantian warna latar antarblok bila membantu pemisahan (A11).

## Kriteria penerimaan

- [ ] Seluruh isi berasal dari data; periode berjalan tampil "Present".
- [ ] Nama proyek pada keahlian menaut ke detail yang benar.
- [ ] Hierarki heading berurutan.
- [ ] Susunan mobile dirancang ulang, bukan kolom yang dikecilkan.
- [ ] Foto tidak terdistorsi; bila foto kedua belum ada, memakai placeholder.
