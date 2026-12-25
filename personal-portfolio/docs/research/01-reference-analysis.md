# 01 — Analisis Website Referensi

Referensi: <https://dennissnellenberg.com/> (portofolio Dennis Snellenberg, freelance designer & developer). Tanggal observasi: 25 Desember 2026.

## Peta dokumen

| Dokumen | Isi |
|---|---|
| 01 (ini) | Metode, sumber, keterbatasan, konsep, inventaris halaman |
| [02-design-system.md](02-design-system.md) | Warna, tipografi, spacing, grid, bentuk, token |
| [03-layout-analysis.md](03-layout-analysis.md) | Struktur tiap halaman dan perilaku responsif |
| [04-animation-breakdown.md](04-animation-breakdown.md) | Setiap animasi: trigger, timing, easing, cara kerja |
| [05-technical-analysis.md](05-technical-analysis.md) | Stack, arsitektur, performa, bug, rekomendasi teknis |
| [06-ui-ux-analysis.md](06-ui-ux-analysis.md) | User journey, interaksi, touch, aksesibilitas |
| [07-design-direction.md](07-design-direction.md) | Arah desain portofolio Anda |
| [08-research-summary.md](08-research-summary.md) | Ringkasan dan langkah berikutnya |

## Label bukti

Dipakai di semua dokumen:

- **[O]** Observasi langsung di browser (diukur atau dilihat).
- **[K]** Pemeriksaan kode publik (HTML, CSS, JavaScript yang dimuat situs).
- **[E]** Estimasi atau inferensi teknis, belum dibuktikan.
- **[R]** Rekomendasi.

## Metode

1. HTML, 5 file CSS, `index-new.js`, `locomotive-scroll.min.js`, `sitemap.xml`, dan `robots.txt` diunduh lalu dibaca. JavaScript utama tidak diminifikasi, sehingga parameter animasi bisa dikutip persis.
2. Chromium headless (Playwright) menjalankan situs asli pada viewport 1440×900, iPhone 13, iPad gen 7 (potret dan lanskap).
3. Nilai transform, posisi, dan opacity disampel per frame dengan `requestAnimationFrame`; performa diukur dengan `PerformanceObserver`.
4. Uji keyboard (Tab, Escape), `prefers-reduced-motion`, dan hitungan listener/tween setelah 6 kali pindah halaman.

## Keterbatasan

- Library dari CDN (jsDelivr, cdnjs, code.jquery.com) tidak bisa diakses dari lingkungan riset. Sebagai gantinya dipakai paket npm resmi dengan **versi yang sama** (jQuery 3.5.1, js-cookie 2.2.0, GSAP 3.9.1, Barba 2.10.3, vanilla-lazyload 17.6.1). Waktu unduh CDN asli tidak ikut terukur.
- Google Analytics diblokir.
- Hanya Chromium. **Safari/iOS asli, Firefox, dan perangkat fisik tidak diuji.** Emulasi mobile meniru viewport dan sentuhan, bukan kinerja perangkat.
- FPS dan Core Web Vitals adalah angka laboratorium dari satu kali jalan per skenario, bukan data pengguna nyata.
- Form kontak tidak dikirim, sehingga state sukses dan error dari server tidak diamati.
- Dari 11 halaman proyek di sitemap, hanya `/work/twice` yang ditelusuri penuh di browser; `/work/the-damai` dan `/work/fabric` hanya diunduh HTML-nya.
- Kesan "halus" dinilai dari sampel angka dan frame diam, bukan dari menonton gerak secara real time. Sebaiknya Anda membuka situsnya sendiri untuk merasakan ritmenya.

## Konsep dan karakter

**Satu kalimat:** portofolio editorial bergaya Swiss/minimalis, tempat tipografi besar, ruang kosong, dan garis tipis menjadi struktur, sementara gerak yang lentur memberi kepribadian.

| Aspek | Temuan |
|---|---|
| Gaya | Minimalis editorial; datar, tanpa gradient dekoratif, glow, glassmorphism, atau card berbayang [O][K] |
| Karakter visual | Netral (hitam hangat, putih, abu) dengan satu aksen biru [K] |
| Motif berulang | **Lingkaran**: tombol bulat, tombol menu, cursor, titik aktif, avatar, tepi lengkung [O] |
| Sumber kesan premium | Skala tipografi ekstrem (216 px vs 10 px), whitespace besar, satu font dengan satu weight, easing konsisten [O][K] |
| Storytelling Home | Orang → klaim → bukti (karya) → ajakan bekerja sama [O] |

Yang membuatnya terasa mahal bukan banyaknya efek, melainkan disiplin: sedikit elemen, dan setiap efek dipakai ulang secara konsisten.

## Inventaris halaman

| URL | Fungsi | Diperiksa |
|---|---|---|
| `/` | Hero, intro, karya terbaru, footer kontak | [O] desktop, tablet, mobile |
| `/work` | Daftar 11 proyek, filter, tampilan list/grid | [O] desktop, mobile |
| `/work/<slug>` | Studi kasus + "Next case" (11 di sitemap) | [O] `twice` |
| `/about` | Profil, layanan, kredensial | [O] desktop, mobile |
| `/contact` | Form 5 pertanyaan + detail kontak/bisnis | [O] desktop, mobile |
| `/archive` | Daftar 66 proyek lama; tidak ada di navigasi | [O] desktop |
| `/styleguide` | Panduan gaya internal yang bisa diakses publik | [O] desktop |
| 404 | Video drone layar penuh + tombol kembali | [O] desktop |

## Indeks screenshot

Semua di [`screenshots/`](screenshots/), diambil dari situs referensi untuk keperluan riset internal. Foto, karya, dan konten di dalamnya milik Dennis Snellenberg dan kliennya; **jangan dipakai sebagai aset website Anda**. Email, telepon, dan nomor registrasi usaha disamarkan.

| File | Isi |
|---|---|
| `01`–`02` | Preloader: kata sapaan, lalu tirai lengkung |
| `03`–`07` | Home: hero, intro, hover proyek, lengkung footer, footer |
| `08`–`09` | Menu terbuka, transisi halaman |
| `10`–`11` | Work: list dan grid |
| `12`–`13` | About: header dan layanan |
| `14`–`16` | Studi kasus: header, mockup, next case |
| `17`–`18` | Kontak, 404 |
| `19`–`21` | Mobile (home, menu), tablet |

## Sumber

- Situs referensi dan aset publiknya: `/assets/js/index-new.js`, `/assets/css/{normalize,locomotive-scroll,styleguide,components,style-new}.css`, `/assets/js/locomotive-scroll.min.js`, `/sitemap.xml`, `/robots.txt`.
- [Profil Dribbble Dennis Snellenberg](https://dribbble.com/dennissnellenberg)
- [Profil ringkas di uiuxshowcase](https://uiuxshowcase.com/portfolio/dennis-snellenberg) (pihak ketiga, hanya konteks)
- [Webflow: GSAP kini gratis](https://webflow.com/blog/gsap-becomes-free) dan [lisensi standar GSAP](https://gsap.com/community/standard-license/)
- [Pangram Pangram: Neue Montreal](https://pangrampangram.com/products/neue-montreal) dan [FAQ lisensi](https://pangrampangram.com/faq)
- [README Lenis](https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md)
- [Fontshare (ITF)](https://www.indiantypefoundry.com/news/introducing-fontshare)
- Registry npm untuk versi dan lisensi library.
