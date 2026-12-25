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

Diuji 25 Desember 2026 di Chromium.

- [x] Seluruh matriks diperiksa dengan screenshot: 10 ukuran × 6 halaman, tanpa overflow horizontal, teks terpotong, atau target sentuh di bawah 44 px. Zoom disimulasikan dengan viewport 720×450 (200%) dan 320×256 (400%).
- [x] axe-core (dipasang di luar proyek) tanpa pelanggaran: semua halaman di semua ukuran, form berisi error dan hasil, tampilan grid, dan menu terbuka.
- [x] Alur Home → Work → filter → detail → proyek berikutnya → Contact → form selesai hanya dengan keyboard. Setiap perhentian Tab punya cincin fokus, terlihat di layar, dan tidak tertutup elemen lain.
- [x] Daftar uji manual diserahkan: [`../testing/manual-checklist.md`](../testing/manual-checklist.md).

Kontras pasangan warna terendah 4,82:1 (aksen di atas latar terang), di atas batas AA 4,5:1.

**Belum dinilai:** Firefox, Safari, perangkat fisik, zoom browser sungguhan, dan pembaca layar sungguhan.

## Batasan

Lingkungan kerja hanya punya Chromium. Kompatibilitas Firefox dan Safari **tidak bisa dinyatakan lolos** tanpa uji dari pemilik.
