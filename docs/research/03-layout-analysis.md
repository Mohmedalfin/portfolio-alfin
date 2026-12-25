# 03 — Layout dan Struktur Halaman

Sumber: HTML/CSS [K] dan penelusuran di browser [O]. Detail gerak ada di [04](04-animation-breakdown.md).

## Kerangka global

```
body[data-barba="wrapper"]
├── .loading-container          preloader + tirai transisi (persisten)
└── main[data-barba="container"]  diganti setiap pindah halaman
    ├── preview gambar + cursor "View"
    ├── tombol menu bulat (fixed, kanan atas)
    ├── overlay + panel menu (fixed, kanan)
    └── .main-wrap[data-scroll-container]
        ├── header (termasuk nav bar)
        ├── section …
        ├── .footer-rounded-div   lengkung
        └── .footer-wrap
```

**Navigation bar** bersifat `absolute`: ikut tergulung bersama hero, tidak sticky. Kiri: kredit "© Code by Dennis". Kanan: Work · About · Contact. Setelah scroll melewati 30% viewport, tombol menu bulat muncul menggantikan peran nav [O][K].

## Home (`/`)

Tinggi total ±3.650 px pada 1440×900 (±4 layar) [O].

| # | Section | Tinggi/posisi | Isi dan peran |
|---|---|---|---|
| 1 | Hero | `min-height:115vh` | Foto penuh; lencana lokasi menempel di kiri tengah; "Freelance Designer & Developer" di kanan; nama raksasa berjalan di bawah. Tinggi >100vh sengaja memberi ruang parallax dan memancing scroll. |
| 2 | Intro | padding ±189 px | 70%: klaim besar. 30%: paragraf kecil + tombol bulat "About me" yang menggantung ke bawah. |
| 3 | Recent work | 4 baris | Desktop: daftar teks bergaris (judul 70%, layanan 30%). ≤1024 px: diganti grid kartu 2 kolom (hanya 2 proyek). |
| 4 | CTA | tengah | Pill "More work ¹¹" (jumlah proyek sebagai superskrip). |
| 5 | Footer | ±1 layar | Lihat di bawah. |

Alur visualnya bergantian: padat (foto) → lapang (teks) → ritmis (daftar) → gelap (ajakan).

## Footer (dipakai di Home, Work, About, Archive)

1. Lengkung yang mengempis saat mendekat.
2. Avatar kecil + "Let's work / together" (H2 88 px).
3. Garis pemisah dengan tombol bulat "Get in touch" menimpa garis di kanan; panah diagonal di atasnya.
4. Dua pill: email dan telepon.
5. Baris bawah: versi, waktu lokal (diperbarui tiap detik), tautan sosial.

Footer juga menjalankan fungsi halaman kontak mini, sehingga kontak bisa dicapai dari ujung halaman mana pun.

Variasi: studi kasus memakai footer **"Next case"**; Contact memakai footer ringkas tanpa ajakan; 404 memakai footer transparan di atas video.

## Work (`/work`)

| Section | Isi |
|---|---|
| Header | H1 "Creating next level / digital products" |
| Filter | Kiri: All · Design⁷ · Development¹¹. Kanan: tombol list/grid. Grid disembunyikan ≤1024 px. |
| List | Kolom Client 44% · Location 20% · Services 22% · Year 14%, dengan preview mengambang saat hover |
| Grid | 2 kolom kartu 1:1, judul, garis, layanan + tahun; 1 kolom ≤620 px |
| CTA | Menuju arsip |

Pilihan list/grid disimpan di cookie `view` selama 14 hari [O][K].

## Project detail (`/work/<slug>`)

| Urutan | Blok (`class`) | Isi |
|---|---|---|
| 1 | `case-header` | Judul saja, sangat besar, banyak ruang kosong |
| 2 | `case-intro` | 3 kolom: Role/Services · Credits · Location & Year |
| 3 | `case-intro-image` | Gambar lebar dengan tombol bulat "Live site" menimpa tepinya |
| 4+ | `block-device` | Mockup laptop di atas warna klien, berisi video layar |
| | `block-fullwidth` | Media penuh selebar layar |
| | `block-mobile-devices` | 1–3 mockup ponsel |
| akhir | `footer-case-wrap` | "Next case", judul proyek berikutnya, thumbnail mengintip, tombol "All work" |

Studi kasus **hampir tanpa narasi**: visual yang bercerita. Blok bersifat modular (urutannya dirakit dari CMS [E]).

## About (`/about`)

| Section | Komposisi |
|---|---|
| Header | H1 2 baris, garis, lingkaran biru berisi globe menimpa garis |
| Foto | 35% teks kecil + panah, 65% foto potret 135% |
| Layanan "I can help you with…" | 3 kolom bernomor 01–03; latar berubah putih → abu saat scroll |
| Kredensial | 50/50 foto + lencana Awwwards berputar + paragraf |
| Footer | Sama dengan Home |

## Contact (`/contact`)

Seluruhnya gelap. 73%: H1 lalu form bernomor 01–05 (nama, email, organisasi, layanan, pesan), dipisah garis, tombol kirim bulat. 27%: avatar, detail kontak, detail bisnis, sosial [O].

Form dibuat seperti percakapan: pertanyaan sebagai judul field ("What's your name?"), placeholder sebagai contoh jawaban.

## Menu overlay

Panel kanan setinggi layar (lebar 540 px @1440; 100% ≤540 px), tepi kiri melengkung saat masuk. Isi: label "Navigation", garis, 4 tautan ±60 px, label "Socials" di bawah. Halaman di belakang digelapkan [O].

## Perilaku responsif

Breakpoint yang dipakai [K]: 1200, 1024, 1000, 900, 840, 720, 620, 540, 460, 450, 390, 380 px, ditambah `max-height:680px`.

| Elemen | Desktop (1440) | Tablet potret (810) | Lanskap (1080) | Mobile (390) |
|---|---|---|---|---|
| Smooth scroll | Ya | Tidak | Tidak (perangkat sentuh) | Tidak |
| Nav atas | 3 tautan | 3 tautan | 3 tautan | Tombol "• Menu" |
| Nama hero | 216 px | 144 px | 162 px | 144 px |
| Lencana lokasi | Kapsul + teks | Kapsul + teks | Kapsul + teks | Hanya globe |
| Karya di Home | Daftar + preview | Grid 2 kolom | **Daftar** | Kartu 1 kolom |
| Klaim intro | 33 px, 70/30 | 25 px, 70/30 | 25 px, 70/30 | 25 px, ditumpuk |
| Padding container | 115/230 px | 97 px | 130 px | 20 px |

Nilai pada tabel diambil dari observasi [O].

Catatan kritis:

- **iPad lanskap (1080 px) mendapat daftar teks tanpa gambar**, karena pergantian layout memakai lebar layar (1024 px) sementara preview bergantung pada hover. Di perangkat sentuh itu, proyek tampil tanpa visual sama sekali [O].
- Mobile bukan versi yang diperkecil: susunan hero, kartu karya, tombol selebar layar, dan menu penuh dirancang ulang.
- Tinggi hero mobile memakai variabel `--vh` dari JavaScript untuk mengatasi toolbar browser [K]. Sekarang cukup dengan `svh`/`dvh`.

## Inventaris komponen

`NavBar` · `MenuToggle` · `MenuPanel` · `Preloader/Curtain` · `RoundButton` · `PillButton` · `TextLink` (titik/garis bawah) · `WorkList` · `WorkTile` · `FloatingPreview` · `CursorBadge` · `FilterBar` · `SectionLabel` · `Divider` · `CurvedEdge` · `CaseMeta` · `DeviceBlock` · `MediaBlock` · `NextCase` · `Footer` · `ContactForm` · `LocalTime` · `Globe`.
