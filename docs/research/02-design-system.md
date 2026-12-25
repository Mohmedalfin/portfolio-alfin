# 02 — Design System Referensi

Nilai di bawah berasal dari CSS publik [K] dan `getComputedStyle` pada viewport 1440×900 [O]. Ini dokumentasi referensi; usulan token untuk situs Anda ada di [07](07-design-direction.md).

## Warna

| Token asli | Nilai | Peran |
|---|---|---|
| `--color-dark` | `#1C1D20` | Teks utama, section gelap, footer |
| `--color-dark-dark` | `#141517` | Preloader/tirai transisi |
| `--color-white` | `#FFFFFF` | Latar utama |
| `--color-lightgray` | `#E9EAEB` | Section pemisah (layanan, arsip) |
| `--color-gray` | `#999D9E` | Latar hero (menyatu dengan latar foto) |
| `--color-blue` | `#455CE9` | **Satu-satunya aksen**: tombol bulat, fill hover, cursor |
| `--color-blue-dark` | `#334BD3` | Fill hover di atas tombol biru |
| `--color-border` | `rgba(28,29,32,.175)` | Garis di latar terang |
| `--color-border-light` | `rgba(255,255,255,.2)` | Garis di latar gelap |

Aturan pemakaian yang teramati:

- Aksen biru **hanya** menandai hal yang bisa diklik atau sedang di-hover. Tidak dipakai untuk teks judul atau dekorasi.
- Selection teks diberi warna biru.
- Hierarki tambahan dibuat dengan `opacity` (.5 untuk label, .33 untuk placeholder dan baris yang di-hover), bukan warna baru. Dampak kontrasnya dibahas di [06](06-ui-ux-analysis.md#aksesibilitas).
- Tema terang/gelap diganti per section dengan class `.theme-dark`, bukan toggle pengguna.

## Tipografi

Font tunggal: **Neue Montreal** (didaftarkan sebagai `'Dennis Sans'`, OTF self-hosted) [K]. CSS mendaftarkan weight 300/450/800, tetapi semua elemen teks yang diukur memakai **450** [O].

| Peran | Aturan CSS | Ukuran @1440 | Line-height |
|---|---|---|---|
| Nama raksasa (hero) | `max(9em, 15vw)` | 216 px | 1.0 |
| Judul proyek (list) | `clamp(3.25em,7vw,8em) × .75` | 75.6 px | 1.0 |
| H1 halaman / H2 footer | `clamp(3.25em,7vw,8em) × .875` | 88.2 px | 1.065 |
| H4 (klaim, subjudul) | `clamp(1.55em,2.3vw,2.5em)` | 33.1 px | 1.45 |
| Body | `clamp(16px,1.2vw,19px)` | 17.3 px | 1.6 (p: 1.66) |
| Label H5 | `.6em`, uppercase, `letter-spacing .05em`, opacity .5 | 10.4 px | 1.065 |

Prinsip yang bisa dipelajari:

- **Dua kutub**: teks sangat besar dan teks sangat kecil, tanpa banyak ukuran tengah.
- Hierarki datang dari ukuran dan ruang, bukan weight.
- Judul diberi jeda baris manual agar membentuk blok dua baris yang rapi ("Let's work / together").

## Spacing dan grid

| Token | Desktop | ≤720 px | ≤540 px |
|---|---|---|---|
| `--section-padding` | `clamp(5em,21vh,12em)` | `12vh` | `max(2.5em,12vh)` |
| `--container-padding` | `clamp(2.5em,8vw,8em)` (6vw jika ≤1200) | – | `clamp(1.25em,4vw,2.5em)` |
| `--gap-padding` | `clamp(1.5em,4vw,2.5em)` | – | – |

- Container maksimum `100em`. Ada tiga kerapatan: `.container` (padding 1×), `.medium` (2×, dipakai untuk intro dan footer), `.small` (3×) [K].
- Pada 1440 px: padding container 115 px, medium 230 px; padding vertikal section ±189 px [O].
- Grid memakai flexbox dengan persentase, bukan 12 kolom. Pola utama: **70/30** (klaim + paragraf), **73/27** (kontak), **35/65** (teks + foto), **3×33%** (layanan) [K].
- Teks selalu rata kiri; asimetri disengaja: kolom kecil diposisikan lebih rendah, tombol bulat "menggantung" di garis pemisah.

## Bentuk, garis, ikon

- **Garis 1 px** adalah satu-satunya pemisah. Tidak ada card, border box, atau shadow.
- **Lingkaran** untuk CTA utama (`clamp(9em,12vw,11em)` ≈ 173 px), tombol menu (`clamp(4em,5.5vw,5em)`), cursor, titik aktif.
- **Pill** (`border-radius 2.125em`, tinggi `4.25em`) untuk tombol sekunder dan filter, hanya dengan inset shadow 1 px sebagai outline.
- **Sudut siku** untuk semua gambar, tanpa radius.
- Ikon: SVG inline tipis (panah diagonal, globe, grid/list). Globe dibuat dari CSS murni.

## Gambar dan media

- Thumbnail proyek persegi 1:1 (810×810, q72) dengan latar warna khas tiap proyek sehingga grid tetap konsisten walau konten beragam [K][O].
- Studi kasus memakai warna latar per klien (mis. `#C0CAC9`), mockup perangkat, dan video layar.
- Foto diri dengan latar abu polos yang warnanya disamakan dengan latar section, sehingga orang tampak "keluar" dari halaman [O].

## Konsistensi

Yang konsisten di semua halaman: navigasi atas, header dengan H1 dua baris, garis pemisah, label H5 uppercase, footer "Let's work together" dengan lengkung, tombol bulat biru, dan kurva easing `cubic-bezier(.7,0,.3,1)`.

Ketidakkonsistenan kecil: CSS menyimpan class yang tidak lagi terpakai (section `horizontal-items` dikomentari di HTML, class `.faq` tanpa markup di halaman yang diperiksa) dan sebagian easing memakai varian `(.7,0,.2,1)` [K].

## Ringkasan token referensi

```css
:root {
  --color-dark: #1c1d20;
  --color-light: #fff;
  --color-muted-bg: #e9eaeb;
  --color-accent: #455ce9;
  --section-padding: clamp(5em, 21vh, 12em);
  --container-padding: clamp(2.5em, 8vw, 8em);
  --gap-padding: clamp(1.5em, 4vw, 2.5em);
  --ease-main: cubic-bezier(.7, 0, .3, 1);
  --dur-fast: .3s;  --dur-base: .5s;  --dur-smooth: .7s;  --dur-slow: .9s;
}
```
