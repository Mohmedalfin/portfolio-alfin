# 08 — Ringkasan Riset

> **Catatan Phase 00:** sebagian rekomendasi di dokumen ini sudah digantikan oleh brief frontend. Acuan yang berlaku: [PRD induk](../prd/00-master.md#arah-desain).

## Temuan utama

1. **Kekuatan referensi adalah disiplin:** satu font, satu weight, satu aksen, garis 1 px, motif lingkaran, satu keluarga easing. → [02](02-design-system.md)
2. **Alur Home:** orang → klaim → karya → ajakan; kontak selalu tersedia di footer. → [03](03-layout-analysis.md)
3. **Motion bertumpu pada sedikit pola:** tirai lengkung, entrance `Expo.easeOut`, parallax, magnetik, preview yang menyusul mouse. 20 kelompok animasi terdokumentasi dengan parameternya. → [04](04-animation-breakdown.md)
4. **Teknologi:** HTML dari server (Kirby/PHP, keyakinan tinggi), GSAP 3.9.1, ScrollTrigger, Barba 2.10.3, Locomotive 4.1.3, jQuery. Tanpa framework komponen. → [05](05-technical-analysis.md)
5. **Kelemahan yang jangan ikut ditiru:** CLS 0.38 (mobile throttled 0.56), reduced motion diabaikan, navigasi keyboard praktis rusak, listener menumpuk tiap pindah halaman, kontras hero gagal. → [05](05-technical-analysis.md), [06](06-ui-ux-analysis.md)

## Rekomendasi

| Area | Usulan |
|---|---|
| Arah desain | "Editorial × Sistem": tipografi besar, grid tegas, diagram sebagai visual utama |
| Ambil | Prinsip hierarki, ritme section, tirai transisi, daftar + preview, footer CTA |
| Tinggalkan | Identitas khas pemilik referensi dan seluruh asetnya |
| Kandidat teknologi | Astro + Tailwind + GSAP + Lenis (belum diputuskan) |
| Kualitas sejak awal | Reduced motion, keyboard, `destroy()` di tiap modul motion |

## Kriteria penerimaan untuk PRD

- LCP ≤2.5s (konten terlihat), INP ≤200 ms, CLS ≤0.1.
- JavaScript awal ≤120 KB gzip.
- Preloader ≤1.2s, sekali per sesi, bisa dilewati.
- Seluruh fungsi bisa dipakai dengan keyboard; fokus selalu terlihat.
- `prefers-reduced-motion` mematikan smooth scroll, parallax, dan magnetik.
- Kontras teks WCAG AA.
- Tidak ada pertambahan listener/tween setelah 10 kali pindah halaman.
- Diuji di Chrome, Firefox, Safari, iOS Safari, Chrome Android.

## Keputusan yang dibutuhkan dari Anda

1. Arah desain: A, B, atau C ([07](07-design-direction.md#tiga-pilihan-arah))?
2. Tujuan utama situs: magang/kerja backend, freelance, atau keduanya?
3. Bahasa konten?
4. Situs multi-halaman dengan transisi, atau satu halaman panjang dulu?
5. Pertahankan Tailwind dan GitHub Pages?
6. Proyek mana yang ditampilkan, dan apakah ada repo/demo yang bisa dibuka?

## Tahap berikutnya

1. PRD: tujuan, audiens, halaman, konten, kriteria di atas.
2. Kumpulkan konten dan diagram proyek.
3. Wireframe desktop dan mobile.
4. Prototipe motion kecil (tirai, reveal, daftar proyek) sebelum membangun semua.
5. Arsitektur frontend dan keputusan stack final.

## Risiko dan catatan

- **Repositori ini publik dan GitHub Pages aktif.** `screenshots/` memuat foto dan karya pihak lain. Kalau tidak ingin ikut terpublikasi, hapus folder itu sebelum branch riset digabung ke `main`.
- Gerak belum dinilai di perangkat fisik maupun Safari; lihat [keterbatasan](01-reference-analysis.md#keterbatasan).
- Angka performa referensi adalah hasil laboratorium, bukan data pengguna.
