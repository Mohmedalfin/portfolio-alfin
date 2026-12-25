# PRD Induk — Personal Portfolio (Frontend)

Status: **disetujui** (Phase 01 dimulai atas rencana ini) · Disusun pada Phase 00.

Dokumen ini berlaku untuk semua modul. PRD per modul hanya memuat hal yang khusus. Arsitektur ada di [00-architecture.md](00-architecture.md), urutan kerja di [00-roadmap.md](00-roadmap.md).

## Tujuan

Situs portofolio statis bergaya editorial dan interaktif untuk Muhammad Alfin Maulana, dengan kualitas visual dan gerak setingkat [referensi](../research/01-reference-analysis.md), identitas sendiri, dan tanpa kelemahan teknis referensi.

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

## Data konten

| Data | Isi |
|---|---|
| Nama | Muhammad Alfin Maulana (**asli**) |
| Foto | potret yang diberikan pemilik (**asli**) |
| Peran, lokasi | Backend Developer · Bandung, `Asia/Jakarta` (dummy) |
| Email, sosial | `halo@example.com`, `https://example.com/...` (dummy) |
| Proyek | 5 fiktif: Relay, Stockline, Queuewell, Ledgerly, Beacon |
| Pengalaman, pendidikan | organisasi dan institusi fiktif |
| Bahasa konten | Inggris (asumsi; semua teks ada di data) |

Karena nama dan foto asli, **semua data dummy harus diganti sebelum situs dipublikasikan**: riwayat fiktif akan terbaca sebagai klaim nyata. Gambar proyek dibuat sendiri (SVG).

## Aset foto

`src/assets/images/portrait.webp`: 1284×1225, latar transparan, berkas asli tanpa kompresi ulang (122 KB).

- Hanya boleh diubah ukuran dan format, rasio tetap.
- Resolusinya di bawah target 2000 px. Di layar retina desktop, foto setinggi hero akan diperbesar sekitar 1,5× dan terlihat agak lunak. Versi lebih besar dipakai bila ada (lihat R13).
- Repositori ini publik, jadi foto dapat dilihat siapa pun.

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
| 1 | Foto resolusi lebih tinggi | pakai yang ada | Phase 03 |
| 2 | Bahasa konten | Inggris | Phase 03 |
| 3 | Palet dan font di atas | dipakai | Phase 01 |
| 4 | Hosting | build host-agnostic | Phase 10 |
