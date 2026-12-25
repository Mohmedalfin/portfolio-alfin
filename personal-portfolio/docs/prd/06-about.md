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

Diuji 25 Desember 2026 di Chromium pada lebar 320, 390, 810, 1024, dan 1440 px.

- [x] Seluruh isi berasal dari data; periode berjalan tampil "Present".
- [x] Nama proyek pada keahlian menaut ke detail yang benar (10 tautan).
- [x] Hierarki heading berurutan (h1, lalu h2 per blok, h3 di dalamnya).
- [x] Susunan mobile dirancang ulang: foto lebih dulu dan selebar layar, layanan menjadi daftar bernomor, baris pengalaman ditumpuk.
- [x] Foto tidak terdistorsi (`object-fit: cover`); foto kedua belum ada, jadi memakai placeholder.

**Belum dinilai:** rasa gerak parallax dan reveal, Firefox, Safari, perangkat fisik, dan tampilan dengan foto asli.
