# Progress Pengembangan

| Phase | Status |
|---|---|
| 00 Planning & Preparation | Selesai, disetujui |
| 01 Foundation | Selesai, disetujui |
| 02 Navigation & Motion | Selesai, disetujui |
| 03 Homepage | Selesai, disetujui |
| 04 Work | Selesai, disetujui |
| 05 Project Detail | Selesai, disetujui |
| 06 About | Selesai, disetujui |
| 07 Contact | Selesai, disetujui |
| 08 Responsive & Accessibility | Selesai, disetujui |
| 09 Animation Refinement | Selesai, disetujui |
| 10 Audit & Production | Selesai, menunggu persetujuan |

## Phase 00 — 25 Desember 2026

**Dibuat:** `docs/prd/` (indeks, PRD induk, arsitektur, roadmap, PRD 01–10) dan `docs/progress/PROGRESS.md`.

**Diubah:** `docs/research/` dipindah ke `personal-portfolio/docs/research/`; catatan status ditambahkan di 07 dan 08. Kode portofolio lama tidak disentuh.

**Keputusan teknis**

- Data router + lapisan service supaya backend bisa dipasang tanpa mengubah komponen UI.
- CSS Modules dan token; tanpa Tailwind.
- Anggaran JavaScript awal 180 KB gzip, berdasarkan build percobaan (150 KB hanya library).
- Brief frontend menggantikan sebagian arah desain riset.

**Kendala**

- Foto potret belum tersedia.
- Hanya Chromium yang bisa diuji di lingkungan kerja.

**Belum dikerjakan:** semua kode aplikasi. `package.json` belum ada.

## Phase 01 — 25 Desember 2026

**Dibuat**

| Bagian | File |
|---|---|
| Proyek | `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.js`, `index.html`, `.nvmrc`, `.gitignore`, `public/favicon.svg` |
| Aplikasi | `src/main.jsx`, `src/App.jsx`, `src/layouts/RootLayout.*` |
| Data | `src/data/{profile,site,projects,about}.js`, `src/services/content.js` |
| Desain | `src/styles/{tokens,reset,base}.css`, `src/config/{routes,media}.js` |
| Komponen dan hook | `src/components/common/{PageTitle,ResponsiveImage,ProjectLinks}`, `src/hooks/{useMediaQuery,useReducedMotion}.js` |
| Halaman kerangka | `src/pages/{Home,Work,ProjectDetail,About,Contact,NotFound}/` |
| Aset | `src/assets/images/portrait.webp`, 14 SVG proyek, 2 font woff2 dan lisensi OFL |

**Pengujian** (Chromium; 390×844, 810×1080, 1440×900, pada build `preview`)

- Lint dan build lolos; console bersih di `preview` dan `dev`.
- 8 URL (termasuk 2 kasus 404): satu `<h1>`, judul dokumen benar, gambar termuat dan ber-`alt`, tanpa scroll horizontal, tanpa permintaan ke host luar.
- Navigasi antarhalaman dan tombol back tanpa muat ulang dokumen; "Next project" memutar dari terakhir ke pertama.
- Keyboard: skip link tampil dan memindahkan fokus ke `<main>`; fokus terlihat.
- Data: slug unik, semua gambar ada, tautan skill ke proyek valid, service mengembalikan salinan.
- Reduced motion: belum ada animasi untuk diuji.

**Keputusan teknis**

- `assetsInlineLimit: 0` agar gambar kecil tidak masuk bundle JavaScript.
- Judul dokumen diset lewat `document.title`; `<title>` React akan kalah oleh yang statis di `index.html`.
- Loader diletakkan di luar chunk lazy supaya data dan kode diambil paralel.
- `role` masuk ringkasan proyek karena daftar Work membutuhkannya.
- Berkas font disalin ke `assets/fonts/`, tanpa dependency tambahan.
- GSAP dan Lenis belum dipasang.

**Kendala dan sisa**

- Foto 1284×1225, di bawah target 2000 px (R13).
- Navigasi atas dan `ProjectLinks` bersifat sementara (diganti di Phase 02 dan 03).
- `useReducedMotion` belum dipakai sampai Phase 02.
- Fokus belum dipindah ke `<h1>` setelah pindah halaman (Phase 02).
- Belum diuji di Firefox, Safari, atau perangkat fisik.

## Phase 02 — 25 Desember 2026

**Dibuat**

| Bagian | File |
|---|---|
| Orkestrasi gerak | `components/motion/{MotionProvider,PageCurtain,TransitionLink,Magnetic}` |
| Navigasi | `components/navigation/{Header,MenuToggle,MenuOverlay}` |
| Komponen | `components/ui/RoundButton` |
| Hook | `useMotion`, `useScrollManager`, `useScrolledPast`, `useEntrance` |
| Lain | `animations/gsap.js`, `config/{motion,pages}.js`, `utils/{focusHeading,introSession,pageName}.js` |

**Diubah:** `index.html` (warna preloader sebelum JavaScript tiba), `RootLayout`, `App.jsx`, halaman kerangka (tautan transisi dan `data-enter`), `tokens.css`, `base.css`, `data/site.js`. Dependency baru: `gsap`, `lenis`.

**Pengujian:** hasil ada di [PRD 02](../prd/02-navigation-motion.md#kriteria-penerimaan). Tambahan:

- Sentuh 390×844: tanpa smooth scroll, tombol menu selalu tampil, ketukan di atas tombol tersembunyi hanya melewati preloader.
- Preferensi reduced motion diubah saat halaman terbuka: smooth scroll mati lalu hidup lagi.
- CPU diperlambat 4×: p95 frame 16,8 ms; satu frame terpanjang 83 ms saat transisi, 33 ms saat menu dibuka.

**Bug yang ditemukan saat pengujian dan sudah diperbaiki**

1. Back tepat saat halaman diganti menahan tirai sampai batas 8 detik.
2. Fill `RoundButton` tidak pernah terlihat (GSAP menumpuk geseran CSS).
3. Tombol menu berada setelah seluruh konten dalam urutan Tab.
4. Reduced motion: fokus tidak masuk ke menu.
5. Ketukan untuk melewati preloader bisa tembus ke tautan di bawahnya (dicegah, ditemukan saat membaca kode).

**Keputusan teknis**

- Menu memakai transisi CSS; tirai, magnetik, dan entrance memakai GSAP.
- Entrance hanya diputar setelah tirai, tidak pada back/forward atau muat ulang.
- Kunci scroll memberi ruang pengganti scrollbar agar layout tidak bergeser.
- `@gsap/react` ditunda ke Phase 03.

**Sisa**

- `RoundButton` baru dipakai di 404 dan tombol menu; pemakaian utamanya di Phase 03.
- Header di atas hero gelap belum diberi warna terang (Phase 03).
- Rasa gerak perlu dinilai pemilik; Firefox, Safari, dan perangkat fisik belum diuji.

## Phase 03 — 25 Desember 2026

**Dibuat**

| Bagian | File |
|---|---|
| Section Home | `sections/{Hero,Intro,FeaturedWork,AboutPreview}` |
| Gerak | `components/motion/{Marquee,WordReveal,FadeIn,Scrub}` |
| Komponen bersama | `components/common/{ProjectList,ContactCta,Footer,LocalTime}`, `components/ui/{PillButton,SectionLabel}` |

**Diubah:** `HomePage`, `WorkPage` (memakai `ProjectList`), `App.jsx` (data Home dan `handle`), `RootLayout`, `Header`, `MenuToggle`, `data/site.js`, `config/motion.js`, `animations/gsap.js`, `tokens.css`, `base.css`.
**Dihapus:** `ProjectLinks`, `HomePage.module.css`. **Dependency baru:** `@gsap/react`.

**Pengujian:** hasil ada di [PRD 03](../prd/03-homepage.md#kriteria-penerimaan). Tambahan:

- Marquee 115 px/s, berbalik saat scroll naik, berhenti di luar layar.
- Footer: lengkung mengempis dari 0,96 ke 0 di dasar halaman.
- Keyboard: urutan Tab sesuai tampilan, tanpa berhenti di elemen tersembunyi.
- Setelah 18 kali pindah halaman (termasuk back/forward): listener, node, tween, dan ScrollTrigger tidak bertambah.
- Uji Phase 02 diulang dan lolos. JavaScript awal 164 KB gzip.

**Bug yang ditemukan dan sudah diperbaiki**

1. Pindah dari Home menggeser seluruh konten 96 px (CLS 0,067–0,114). Header kini selalu di luar alur.
2. Wajah tertutup teks di 2560×1440, 844×390, dan 360×640.
3. Tombol menu nyaris tak terlihat di atas footer gelap.

**Keputusan teknis**

- Warna `--hero-bg` dipertahankan: pakaian di foto gelap, sehingga marquee berwarna kertas tetap kontras.
- Parallax horizontal pada nama (riset A6) tidak dipakai: marquee sudah bergerak dan berbalik arah.
- Tinggi foto dibatasi 1225px (tinggi berkas).
- Footer dirender layout lewat `handle`, agar menjadi landmark `contentinfo`.
- Preload foto di HTML dicoba dan ditolak: LCP kunjungan pertama memburuk dari 2,54s ke 3,0s.

**Sisa**

- LCP di ponsel lambat (lihat di atas), untuk diputuskan di Phase 10. Pilihan: persingkat atau lewati preloader bila muat sudah lama; perkecil JavaScript awal.
- Foto 1284×1225 agak lunak di layar retina desktop (R13); berkas asli yang lebih besar akan memperbaikinya.
- Halaman Work, About, dan Contact belum memakai footer (dipasang di phase masing-masing).
- Kalimat di Home (judul, perkenalan, ajakan) masih contoh.
- Firefox, Safari, dan perangkat fisik belum diuji.

## Phase 04 — 25 Desember 2026

**Dibuat**

| Bagian | File |
|---|---|
| Interaksi daftar | `components/motion/ProjectPointer` |
| Kontrol | `components/common/{FilterBar,ViewToggle}` |
| Hook | `useSwapTransition`, `useStoredChoice` |

**Diubah:** `WorkPage`, `ProjectList` (mode grid, kolom peran, preview), `App.jsx` (kategori dan footer), `services/content.js` (`getCategories`), `data/{projects,site}.js`, `config/motion.js`. Tanpa dependency baru.

**Pengujian:** hasil ada di [PRD 04](../prd/04-work.md#kriteria-penerimaan). Tambahan:

- Preview menyusul lebih lambat daripada lencana (100 ms setelah lompatan: sisa jarak 146 px dan 51 px).
- Scroll dengan mouse diam: preview mengikuti baris yang kini ada di bawahnya.
- Setelah 6 putaran (filter, ganti tampilan, pindah halaman): listener tetap 449, tween tetap 6.
- Judul tetap dua baris dari lebar 320 px sampai desktop.
- Uji Phase 02 dan 03 diulang dan lolos. JavaScript awal 165 KB gzip.

**Bug yang ditemukan dan sudah diperbaiki**

1. Kebocoran tween: `killTweensOf` tidak mematikan tween `gsap.quickTo`, sehingga menumpuk tiap ganti filter atau halaman.
2. Judul menjadi tiga baris di ponsel.

**Keputusan teknis**

- Filter berupa tautan, jadi bisa dibuka di tab baru dan mengikuti back/forward.
- Urutan kategori diatur di data; kategori baru otomatis ditambahkan di belakang.
- Preview dan lencana dipasang di `body`, agar tidak terpengaruh transform induknya.
- Pergantian tampilan list/grid memakai animasi yang sama dengan filter.

**Sisa**

- Halaman detail proyek masih kerangka (Phase 05).
- Firefox, Safari, dan perangkat fisik belum diuji.

## Phase 05 — 25 Desember 2026

**Dibuat**

| Bagian | File |
|---|---|
| Blok studi kasus | `components/common/{LabelledSection,ProjectMeta,Gallery,NextProject}` |
| Lengkung bersama | `components/motion/CurveEdge` |

**Diubah:** `ProjectDetailPage` (template lengkap), `Footer` (varian `invite={false}`), `RootLayout`, `PillButton` (varian di latar gelap), `App.jsx`, `styles/tokens.css` (`--curve`), `data/{projects,site}.js`. Tanpa dependency baru.

**Pengujian:** hasil ada di [PRD 05](../prd/05-project-detail.md#kriteria-penerimaan). Tambahan:

- Reduced motion: tidak ada elemen yang bergerak atau tersembunyi.
- Urutan Tab: tautan proyek, blok kode, proyek berikutnya, All work, sosial.
- Uji Phase 02, 03, dan 04 diulang dan lolos. JavaScript awal 166 KB gzip; chunk halaman detail 1,6 KB.

**Keputusan teknis**

- Halaman detail berakhir dengan "Next project" sebagai pengganti ajakan kontak; footer hanya menampilkan baris penutup.
- Isi diberi `key` slug, sehingga reveal dan trigger selalu mulai dari awal saat pindah proyek.
- Gambar utama memakai cover dan tidak diulang di galeri.
- Dokumentasi bisa memuat diagram dan contoh kode; caption gambar berasal dari data.

**Sisa**

- Semua teks studi kasus dan diagram masih contoh.
- Gambar di "Next project" hanya mengintip sebagian; dengan diagram contoh yang terlihat hanya sebagian kotaknya. Dinilai lagi setelah ada gambar asli.
- Firefox, Safari, dan perangkat fisik belum diuji.

## Phase 06 — 25 Desember 2026

**Dibuat**

| Bagian | File |
|---|---|
| Section About | `sections/{AboutIntro,Services,Skills}` |
| Daftar berperiode | `components/common/Timeline`, `utils/formatMonth` |
| Placeholder foto | `assets/images/about-placeholder.svg` |

**Diubah:** `AboutPage`, `LabelledSection` (prop `reveal`), `App.jsx` (daftar proyek dan footer), `data/{about,site}.js`. Tanpa dependency baru.

**Pengujian:** hasil ada di [PRD 06](../prd/06-about.md#kriteria-penerimaan). Tambahan:

- Foto bergeser halus mengikuti scroll; dengan reduced motion diam.
- CLS 0 dan tidak ada overflow horizontal di semua lebar.
- Uji Phase 02–05 diulang dan lolos. JavaScript awal 166 KB gzip.

**Keputusan teknis**

- Pergantian warna latar antarblok (A11) tidak dipakai: garis dan jarak sudah cukup memisahkan.
- Pengalaman dan pendidikan memakai satu komponen (`Timeline`).
- Proyek yang tidak dikenal pada data keahlian diabaikan.
- Judul "Back ends you can trust" dibuat pendek agar tetap besar di ponsel.

**Sisa**

- Foto kedua belum ada: ganti di `data/about.js` (`photos`).
- Semua teks, organisasi, dan institusi masih contoh.
- Durasi transisi halaman terukur 0,89–0,95 detik, target ≤0,9 detik; ditinjau di Phase 09.
- Firefox, Safari, dan perangkat fisik belum diuji.

## Phase 07 — 25 Desember 2026

**Dibuat**

| Bagian | File |
|---|---|
| Section Contact | `sections/{ContactForm,ContactDetails}` |
| Tombol salin | `components/common/CopyButton` |
| Aturan form | `utils/validateContact` dan ujinya |
| Titik kirim | `services/contact` dan ujinya |

**Diubah:** `ContactPage` (halaman gelap), `App.jsx` (header terang, footer ringkas), `data/site.js`, `package.json` (skrip `npm test`, memakai test runner bawaan Node). Tanpa dependency baru.

**Pengujian:** hasil ada di [PRD 07](../prd/07-contact.md#kriteria-penerimaan). Tambahan:

- Klik tombol kirim dari field kosong tetap mengenai tombol: tempat pesan error sudah disediakan.
- Isian tidak hilang setelah submit; mengubah isian menyembunyikan hasil sebelumnya.
- CLS 0 dan tidak ada overflow horizontal di semua lebar.
- Uji Phase 02–06 diulang dan lolos. JavaScript awal 167 KB gzip.

**Bug yang ditemukan dan sudah diperbaiki:** daftar sosial menampilkan bullet.

**Keputusan teknis**

- Tombol berlabel "Prepare message", bukan "Send", karena tidak ada yang dikirim.
- Email dan sosial berada sebelum form di DOM: di ponsel tampil lebih dulu, dan urutan Tab sama dengan urutan baca.
- Pesan panjang diberi catatan bahwa sebagian aplikasi email memotong `mailto:`; tombol salin pesan jadi cadangannya.
- `submitContact` di `services/contact.js` adalah satu-satunya yang perlu diganti saat ada API.

**Sisa**

- Belum ada backend: pesan tidak terkirim dari form.
- Alamat email dan sosial masih contoh.
- Sosial dan jam lokal tampil dua kali (kolom kanan dan footer ringkas), sesuai susunan PRD.
- Durasi transisi halaman kini terukur 0,88–0,95 detik (target ≤0,9 detik); ditinjau di Phase 09.
- Firefox, Safari, dan perangkat fisik belum diuji.

## Phase 08 — 25 Desember 2026

**Dibuat:** `docs/testing/manual-checklist.md`, `pages/NotFound/NotFoundPage.module.css`.

**Diubah:** `RootLayout` (kunci posisi scroll), `MenuOverlay` (panel menjadi `nav`), `RoundButton`, `Header`, `Skills`, `Hero` (gaya), `NotFoundPage`. Tanpa dependency baru di proyek.

**Pengujian:** hasil ada di [PRD 08](../prd/08-responsive-accessibility.md#kriteria-penerimaan). Tambahan:

- Preferensi reduced motion diubah saat halaman terbuka: animasi, smooth scroll, dan preview langsung berhenti dan semua isi terlihat; saat dikembalikan, aktif lagi.
- Menu di layar pendek bisa digulir dengan mouse maupun sentuhan.
- Uji Phase 02–07 diulang dan lolos, termasuk `npm test`. JavaScript awal 167 KB gzip.

**Bug yang ditemukan dan sudah diperbaiki**

1. Alamat yang baru diketik terbuka di posisi scroll halaman sebelumnya.
2. Pada layar sangat pendek dan sempit (zoom 400%), bagian hero bertumpuk.
3. Halaman 404: judul, teks, dan tombol menempel tanpa jarak.
4. Label tombol bulat yang panjang menyentuh tepi lingkaran.
5. Tautan "Work" di header dan "Relay" di About lebih sempit dari 44 px pada layar sentuh.
6. Judul kecil di panel menu berada di luar landmark.

**Sisa**

- Firefox, Safari, perangkat fisik, dan pembaca layar menunggu uji pemilik.
- Durasi transisi halaman (0,88–0,95 detik) ditinjau di Phase 09.

## Phase 09 — 25 Desember 2026

**Dibuat:** `docs/motion/animation-table.md`.

**Diubah:** `config/motion.js` (semua nilai parallax, easing keluar, dan label tirai pindah ke sini), `Scrub`, `Hero`, `AboutIntro`, `ProjectDetailPage`, `useSwapTransition`, `PageCurtain`, `useEntrance`, `MotionProvider`. Tanpa dependency baru.

**Pengujian:** hasil ada di [PRD 09](../prd/09-animation-refinement.md#kriteria-penerimaan). Uji phase sebelumnya diulang dan lolos.

**Bug yang ditemukan dan sudah diperbaiki**

1. Setelah pindah halaman, posisi animasi berbasis scroll meleset sampai 60 px karena diukur saat elemen belum selesai naik.
2. Transisi halaman 0,88–0,95 detik, melewati batas 0,9 detik; sekarang 0,85–0,9 detik setelah berkas halaman termuat.

**Keputusan**

- Tirai menunggu dua frame sebelum membuka agar halaman baru sempat disiapkan; jeda diam di balik tirai dipendekkan dari 0,1 ke 0,03 detik sebagai gantinya.

**Sisa**

- Rasa gerak menunggu penilaian pemilik (daftar di `docs/testing/manual-checklist.md`).
- Frame rate di perangkat nyata, terutama ponsel lama, belum diukur.

## Phase 10 — 25 Desember 2026

**Dibuat:** `README.md`, `.env`, `public/{robots.txt,og.jpg}`, `components/common/PageMeta.jsx` (menggantikan `PageTitle`), `components/ui/TitleLines`, lima ukuran foto AVIF/WebP.

**Diubah:** `index.html` (Open Graph; font mono tidak lagi dimuat awal), `vite.config.js` (library di berkas terpisah), `ResponsiveImage` (`sources`), `Hero`, `data/{profile,site}.js`, halaman (metadata), halaman 404, `reset.css`. Tanpa dependency baru di proyek.

**Audit:** tidak ada berkas atau dependency tak terpakai; `npm audit` 0 temuan dan `npm outdated` kosong. Judul berbaris yang disalin empat kali dijadikan satu komponen. Dua `export` yang tidak diimpor dihapus.

**Pengujian:** hasil ada di [PRD 10](../prd/10-audit-production.md#kriteria-penerimaan). Audit 6 halaman × 10 ukuran dan axe-core lolos; uji keyboard, interupsi, kestabilan memori, `npm test`, dan uji phase sebelumnya lolos.

**Yang diperbaiki**

1. LCP Home di ponsel lambat 2,74 s → sekitar 2,4 s (foto AVIF; font mono tidak di-preload).
2. `robots.txt` tidak ada (alamatnya mengembalikan halaman HTML).
3. Build memunculkan peringatan berkas >500 KB setelah penambahan Phase 10.

**Koreksi:** kriteria frame Phase 09 tidak selalu terpenuhi di desktop (lihat PRD 09).

**Sisa, menunggu pemilik**

- Data asli pengganti contoh, dan foto kedua.
- Pilihan hosting dan domain (untuk `VITE_SITE_URL`, `sitemap.xml`, dan uji deep link).
- Uji Firefox, Safari, perangkat fisik, pembaca layar, dan penilaian rasa gerak.
- Belum ada yang di-deploy. GitHub Pages repositori masih melayani situs lama.
