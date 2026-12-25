# Progress Pengembangan

| Phase | Status |
|---|---|
| 00 Planning & Preparation | Selesai, menunggu persetujuan |
| 01 Foundation | Belum |
| 02 Navigation & Motion | Belum |
| 03 Homepage | Belum (butuh foto potret) |
| 04 Work | Belum |
| 05 Project Detail | Belum |
| 06 About | Belum |
| 07 Contact | Belum |
| 08 Responsive & Accessibility | Belum |
| 09 Animation Refinement | Belum |
| 10 Audit & Production | Belum |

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
