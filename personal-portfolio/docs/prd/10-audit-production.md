# PRD 10 — Final Audit & Production Readiness

**Tujuan:** build statis yang siap dijalankan dan di-deploy.
**Bergantung pada:** 09.

## Pekerjaan

- Audit visual, struktur kode, duplikasi, komponen tak terpakai, dependency tak terpakai.
- Audit ulang responsive, aksesibilitas, dan performa animasi.
- Gambar AVIF/WebP dengan `srcset`; subset font; analisis ukuran bundle.
- Metadata: `<title>` dan deskripsi per route, Open Graph default, favicon, `robots.txt`.
- Halaman 404 dipoles.
- Konfigurasi deploy sesuai hosting yang dipilih (`base`, fallback SPA). `sitemap.xml` bila domain sudah diketahui.
- README proyek: menjalankan, build, mengganti data.

Deploy ke publik hanya dilakukan bila diminta. GitHub Pages di repo ini saat ini melayani situs lama.

## Anggaran

| Aset | Batas |
|---|---|
| JavaScript awal | ≤180 KB gzip |
| Chunk per route | ≤30 KB gzip |
| Font total | ≤150 KB |
| Foto hero (varian terbesar yang dikirim ke mobile) | ≤200 KB |

## Kriteria penerimaan

- [ ] `build` bersih; `preview` lolos uji semua route dan interaksi.
- [ ] Anggaran aset terpenuhi, atau selisihnya dicatat.
- [ ] LCP ≤2.5s, INP ≤200 ms, CLS ≤0.1 (lab, mobile throttled).
- [ ] Lighthouse dijalankan dan hasilnya dicatat apa adanya.
- [ ] Deep link bekerja pada konfigurasi hosting yang dipilih.
- [ ] Tidak ada data dummy atau aset referensi di build yang dipublikasikan; data pribadi hanya yang disetujui pemilik.
