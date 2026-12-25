# PRD 08 — Responsive Design & Accessibility

**Tujuan:** audit menyeluruh dan perbaikan komposisi per perangkat.
**Bergantung pada:** 01–07.

## Matriks uji

| Viewport | Catatan |
|---|---|
| 360×740, 390×844 | mobile, sentuh |
| 844×390 | ponsel lanskap |
| 810×1080, 1080×810 | tablet, sentuh (lanskap adalah celah referensi) |
| 1440×900, 1920×1080, 2560×1440 | desktop |
| Zoom 200% dan 400% | reflow |

## Pemeriksaan

- Tipografi fluid tidak pecah; tidak ada kata terpotong atau scroll horizontal.
- Posisi foto benar di setiap ukuran.
- Target sentuh ≥44×44 px; tidak ada fungsi yang hanya bisa lewat hover.
- Keyboard: urutan fokus, fokus terlihat, skip link, focus trap menu.
- Landmark, urutan heading, `alt`, nama aksesibel, `lang`.
- Reduced motion di semua halaman, termasuk bila preferensi diubah saat halaman terbuka.
- Kontras semua pasangan warna.

## Kriteria penerimaan

- [ ] Seluruh matriks diperiksa di Chromium dengan screenshot.
- [ ] Audit otomatis aksesibilitas (axe-core, dijalankan di luar proyek) tanpa pelanggaran serius atau kritis.
- [ ] Alur utama selesai hanya dengan keyboard.
- [ ] Daftar uji manual untuk Firefox, Safari macOS, iOS Safari, dan Chrome Android diserahkan ke pemilik.

## Batasan

Lingkungan kerja hanya punya Chromium. Kompatibilitas Firefox dan Safari **tidak bisa dinyatakan lolos** tanpa uji dari pemilik.
