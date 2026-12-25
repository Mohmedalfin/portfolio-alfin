# PRD 03 — Homepage

**Tujuan:** kesan pertama yang kuat: orang → klaim → karya → ajakan.
**Bergantung pada:** 02. **Aset:** [foto potret](00-master.md#aset-foto).

## Section

| # | Section | Isi dan komposisi | Gerak |
|---|---|---|---|
| 1 | Hero | Lihat di bawah | A6, A7, A11 |
| 2 | Intro | Klaim besar (±70%) + paragraf kecil dan tombol bulat "About me" (±30%) | A8, A9 |
| 3 | Proyek pilihan | Daftar bergaris (judul, kategori); kartu bergambar bila tanpa hover atau <1024 px; tombol "All work" dengan jumlah proyek | baris meredup, teks bergeser |
| 4 | About preview | Cuplikan cara kerja dan keahlian, tautan ke `/about`; tipografi dan garis, tanpa card | A9 |
| 5 | CTA kontak | Judul dua baris, garis, tombol bulat menimpa garis, email | magnetik |
| 6 | Footer | Lengkung, tahun, jam lokal, sosial | A10 |

CTA kontak dan Footer adalah komponen bersama.

## Komposisi hero

Dipelajari dari [observasi](../research/03-layout-analysis.md#home-) dan [screenshot](../research/screenshots/03-home-hero.jpg).

| Elemen | Desktop 1440×900 | Mobile 390 |
|---|---|---|
| Tinggi | `min-height: 115svh`, memancing scroll | satu layar (`svh`) |
| Foto | Tengah, menempel ke dasar, tinggi ±90% hero, `object-fit: contain` | Tengah, kepala di bawah header |
| Header | Di atas foto, kiri dan kanan | Nama + tombol "Menu" |
| Baris status | Kiri tengah: kota · jam · ketersediaan | Di bawah header, ringkas |
| Peran | Kanan tengah, dua baris, didahului panah | Di atas marquee |
| Marquee nama | Bawah, `max(9rem, 15vw)`, **di depan** foto | ukuran disesuaikan agar wajah bebas |
| Ruang kosong | Area kiri atas dan kanan atas dibiarkan lega | – |

Aturan: wajah tidak pernah tertutup teks; rasio foto tidak diubah; `<h1>` berisi nama dan peran sebagai teks tetap, salinan marquee `aria-hidden`.

## Marquee

±116 px/s; arah mengikuti arah scroll dengan pembalikan halus; berhenti di luar viewport dan saat tab tersembunyi; diam saat reduced motion.

## Kriteria penerimaan

Hasil pengujian 25 Desember 2026, Chromium, build `preview`.

- [x] Komposisi hero sesuai tabel di 390, 810, 1440 px dan 1440×700. Diperiksa juga 360×640, 375×667, 640×900, 844×390, 1024×768, 1280×720, 2560×1440: wajah tidak tertutup teks.
- [x] Foto dimuat prioritas, punya `width`/`height`, tidak terdistorsi (rasio tampil 1,047; berkas 1,048).
- [x] Teks informatif di hero lolos kontras AA (kertas di atas `--hero-bg` 5,66:1).
- [x] Teks reveal tetap terbaca utuh oleh pembaca layar.
- [x] Parallax dan marquee mati saat reduced motion.
- [x] Di perangkat sentuh, setiap proyek pilihan punya gambar (di desktop gambar tidak diunduh).
- [ ] CLS ≤0.1, LCP ≤2.5s. **CLS lolos** (≤0,002). **LCP belum lolos di ponsel lambat simulasi** (4G lambat, CPU 4×): 2,53–2,55s, dan pada kunjungan pertama konten baru terlihat ±2,9s karena preloader. Tanpa pembatasan: 0,7s. Lihat [PROGRESS](../progress/PROGRESS.md#phase-03--25-desember-2026).

## Catatan foto

Pakaian di foto gelap, sehingga teks marquee berwarna kertas di atas badan tetap kontras. Potongan bawah foto harus menempel ke dasar hero. Resolusi: lihat R13 di [roadmap](00-roadmap.md#risiko-teknis).
