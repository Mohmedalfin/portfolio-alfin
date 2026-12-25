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

Diuji 25 Desember 2026 di Chromium headless.

- [x] `build` bersih; `preview` lolos uji semua route dan interaksi.
- [x] Anggaran aset terpenuhi (tabel di bawah).
- [ ] LCP ≤2.5s, INP ≤200 ms, CLS ≤0.1. INP (terburuk 144 ms) dan CLS (≤0,004) terpenuhi. LCP di ambang batas: lihat di bawah.
- [x] Lighthouse dijalankan dan hasilnya dicatat apa adanya.
- [ ] Deep link pada hosting yang dipilih: hosting belum dipilih. Lolos di `preview` dan di server statis biasa pada subfolder.
- [ ] Tidak ada data dummy di build yang dipublikasikan: **belum**, menunggu data asli dari pemilik. Tidak ada aset referensi; data pribadi hanya nama dan foto.

### Anggaran

| Aset | Batas | Hasil |
|---|---|---|
| JavaScript awal | ≤180 KB gzip | 166 KB |
| Chunk per route | ≤30 KB gzip | terbesar 2,4 KB |
| Font total | ≤150 KB | 45 KB (subset latin) |
| Foto hero | ≤200 KB | 41 KB AVIF; 122 KB WebP untuk browser tanpa AVIF |

### LCP dan Lighthouse

LCP terukur: median 7 kali, ponsel 390×844, 1,6 Mbps, RTT 150 ms, CPU 4×. Lighthouse 13.9.1, preset ponsel.

| Halaman | LCP kunjungan pertama | LCP kunjungan ulang | Perf | Aksesibilitas | Best practices | SEO | LCP Lighthouse |
|---|---|---|---|---|---|---|---|
| Home | 2,36 s | 2,21 s | 97 | 100 | 100 | 100 | 2,4 s |
| Work | 2,40 s | 2,15 s | 99 | 100 | 100 | 100 | 1,8 s |
| Detail proyek | 2,36 s | 2,02 s | 98 | 100 | 100 | 100 | 2,4 s |
| About | 2,50 s | 2,00 s | 93 | 100 | 100 | 100 | 2,6 s |
| Contact | 2,28 s | 1,85 s | 98 | 100 | 100 | 100 | 2,4 s |
| 404 | – | – | 98 | 100 | 100 | 63 | 2,4 s |

- About melewati batas menurut Lighthouse, dan antar-pengukuran semua halaman bergeser sekitar ±0,1 s. Penentunya JavaScript awal.
- SEO 63 di 404 disengaja (`noindex`).
- Kategori "agentic browsing" bernilai 50 (`llms.txt`, `ard-schema`): di luar lingkup PRD, tidak dikerjakan.
