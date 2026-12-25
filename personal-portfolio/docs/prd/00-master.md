# PRD Induk — Personal Portfolio (Frontend)

Status: **draf, menunggu persetujuan** · Disusun pada Phase 00.

Dokumen ini berlaku untuk semua modul. PRD per modul hanya memuat hal yang khusus. Arsitektur ada di [00-architecture.md](00-architecture.md), urutan kerja di [00-roadmap.md](00-roadmap.md).

## Tujuan

Situs portofolio statis bergaya editorial dan interaktif untuk seorang developer (data dummy), dengan kualitas visual dan gerak setingkat [referensi](../research/01-reference-analysis.md), identitas sendiri, dan tanpa kelemahan teknis referensi.

Audiens: perekrut, calon klien, sesama developer. Aksi utama: melihat proyek, lalu menghubungi.

## Lingkup

| Termasuk | Tidak termasuk |
|---|---|
| Home, Work, Project Detail, About, Contact, 404 | Backend, database, REST API, autentikasi |
| Navigasi, animasi, interaksi, responsive, aksesibilitas | CMS, admin panel |
| Data dummy terpusat | Pengiriman form ke server |
| Build statis Vite | Blog, arsip, multi-bahasa, dark mode toggle |

## Arah desain

Brief frontend menjadi acuan. Ia menggantikan sebagian rekomendasi riset:

| Topik | Riset ([07](../research/07-design-direction.md), [08](../research/08-research-summary.md)) | Sekarang |
|---|---|---|
| Visual utama hero | Tipografi dan diagram, foto opsional | **Foto potret** |
| Marquee nama | Tidak diambil | **Dipakai** |
| Menu | Bidang lurus | **Overlay lengkung** |
| Motif | Persegi dan ortogonal | Lengkung dan lingkaran, mengikuti referensi |
| Stack | Astro + Tailwind (kandidat) | **React + Vite + JavaScript + CSS** |
| JavaScript awal | ≤120 KB gzip | ≤180 KB gzip (lihat [arsitektur](00-architecture.md#ukuran-bundle)) |

Yang dipertahankan dari arah A: palet hangat, font sendiri, diagram sebagai gambar proyek backend, baris status dengan jam lokal.

### Identitas agar bukan klon

| Elemen referensi | Pengganti |
|---|---|
| Abu `#999D9E`, biru `#455CE9` | Kertas, tinta, vermilion |
| Neue Montreal | Instrument Sans + IBM Plex Mono |
| Preloader sapaan multibahasa | Urutan kata singkat bertema pekerjaan, dari data |
| Lencana lokasi kapsul + globe | Baris status mono: kota · jam WIB · ketersediaan |
| "Let's work together", "Code by …" | Kalimat sendiri |
| Thumbnail karya klien | Diagram dan mockup dummy buatan sendiri |

Tidak ada kode, gambar, ikon, atau teks referensi yang disalin. Hindari juga: gradient dekoratif, glow, glassmorphism, card membulat, dekorasi tanpa fungsi.

### Token awal

```css
--paper: #f3f1ec;
--ink: #121311;
--muted: #5e605a;          /* teks sekunder di paper, 5.64:1 */
--muted-on-ink: #a3a59e;   /* 7.48:1 */
--accent: #b8431a;         /* 4.82:1 di paper */
--accent-on-ink: #ff8a5c;  /* 8.02:1 */
--hero-bg: #5e605a;        /* teks paper di atasnya 5.64:1 */
```

`--hero-bg` bersifat sementara: dikunci setelah foto diterima, karena warna pakaian menentukan keterbacaan marquee yang menimpanya.

Grid 12 / 6 / 4 kolom. Sudut gambar siku. Lingkaran hanya untuk tombol bulat, tombol menu, cursor, titik aktif.

## Data dummy

| Data | Isi |
|---|---|
| Nama | Arka Mahesa (fiktif) |
| Peran | Backend Developer |
| Lokasi, zona waktu | Bandung, Indonesia · `Asia/Jakarta` |
| Email | `halo@example.com` |
| Sosial | tautan `https://example.com/...` |
| Proyek | 5 fiktif: Relay, Stockline, Queuewell, Ledgerly, Beacon |
| Kategori | API, Web App, Infrastructure |
| Bahasa konten | Inggris (**asumsi**, bisa diganti; semua teks ada di data) |

Data pribadi asli tidak dipakai. Gambar dummy dibuat sendiri (SVG).

## Aset foto

**Belum tersedia.** Tidak ada foto potret di repositori (semua branch remote) maupun di upload sesi perencanaan.

Spesifikasi yang dibutuhkan:

- PNG atau WebP dengan **latar transparan** (sudah dipotong rapi).
- Setengah badan sampai pinggang, kepala tidak terpotong.
- Tinggi minimal 2000 px, tanpa diperbesar paksa.
- Lokasi: `personal-portfolio/src/assets/images/portrait.png`, atau dilampirkan di chat.
- Opsional: 1–2 foto lain untuk halaman About.

Foto hanya boleh diubah ukuran dan format, rasio tetap. Sampai foto ada, dipakai siluet placeholder buatan sendiri, dan layout tidak boleh bergantung pada rasio tertentu. Catatan: repositori ini publik, jadi foto yang di-commit dapat dilihat siapa pun.

## Persyaratan global

| Area | Syarat |
|---|---|
| Core Web Vitals (lab, mobile throttled) | LCP ≤2.5s (saat konten **terlihat**), INP ≤200 ms, CLS ≤0.1 |
| Animasi | Utamakan `transform`/`opacity`; mendekati 60 FPS |
| Reduced motion | Tanpa smooth scroll, parallax, marquee, magnetik, preloader; transisi fade ≤200 ms |
| Keyboard | Semua fungsi bisa dipakai; fokus selalu terlihat |
| Kontras | WCAG AA |
| Efek hover | Hanya pada `(hover: hover) and (pointer: fine)` |
| Kebocoran | Listener, tween, ScrollTrigger tidak bertambah setelah 10 kali pindah halaman |

## Definition of Done (setiap phase)

- [ ] `npm run lint` dan `npm run build` lolos.
- [ ] Tidak ada error atau warning di console.
- [ ] Diperiksa di 390×844, 810×1080, 1440×900 (Chromium), dengan screenshot.
- [ ] Diperiksa dengan keyboard dan `prefers-reduced-motion`.
- [ ] Kriteria penerimaan PRD modul dievaluasi satu per satu, termasuk yang gagal.
- [ ] [PROGRESS.md](../progress/PROGRESS.md) diperbarui: file, keputusan, kendala, sisa kerja.
- [ ] Berhenti, menunggu persetujuan sebelum phase berikutnya.

Aksesibilitas, responsive, dan reduced motion dikerjakan **sejak Phase 01–02**. Phase 08 adalah audit dan penyempurnaan, bukan penambahan pertama.

## Keputusan terbuka

Tiap baris punya nilai default, jadi pekerjaan tidak terhenti.

| # | Pertanyaan | Default | Perlu dipastikan sebelum |
|---|---|---|---|
| 1 | Foto potret | placeholder siluet | Phase 03 selesai |
| 2 | Bahasa konten | Inggris | Phase 03 |
| 3 | Palet dan font di atas | dipakai | Phase 01 |
| 4 | Hosting | build host-agnostic | Phase 10 |
