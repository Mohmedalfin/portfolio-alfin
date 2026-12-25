# Portfolio — Muhammad Alfin Maulana

Situs portofolio statis: React, Vite, JavaScript, CSS. Belum ada backend.

> **Belum siap dipublikasikan.** Selain nama dan foto, semua isi masih contoh. Ganti dulu (lihat di bawah).

## Menjalankan

Butuh Node 22.22 atau lebih baru.

```bash
npm ci
```

```bash
npm run dev
```

| Perintah | Guna |
|---|---|
| `npm run build` | Build produksi ke `dist/` |
| `npm run preview` | Menjalankan hasil build |
| `npm test` | Uji aturan form |
| `npm run lint` | Pemeriksaan kode |

## Mengganti data

| Isi | Tempat |
|---|---|
| Nama, peran, headline, lokasi, zona waktu, status, email, foto, kata preloader | `src/data/profile.js` |
| Menu, sosial, semua teks antarmuka, deskripsi per halaman | `src/data/site.js` |
| Proyek dan urutan kategori | `src/data/projects.js`, gambar di `src/assets/images/projects/` |
| Ringkasan, layanan, pengalaman, pendidikan, keahlian, foto kedua | `src/data/about.js` |
| Judul, deskripsi, dan pratinjau tautan sebelum JavaScript jalan | `index.html` |
| Gambar pratinjau tautan (1200×630) | `public/og.jpg` |

Komponen membaca data lewat `src/services/content.js`. Saat backend ada, ubah berkas itu dan `src/services/contact.js`.

**Mengganti foto:** timpa `src/assets/images/portrait.webp` (latar transparan), sesuaikan `width` dan `height` di `profile.js`, lalu hapus `sources` dan berkas `portrait-*.avif`/`.webp`, kecuali Anda membuat ulang ukuran-ukuran itu. Bila rasionya berubah, sesuaikan juga `portraitSizes` di `sections/Hero/Hero.jsx`.

### Sebelum dipublikasikan

- [ ] Tidak ada lagi `example.com` atau kata `Placeholder` di `src/data/`.
- [ ] Proyek, pengalaman, dan institusi fiktif sudah diganti.
- [ ] `about-placeholder.svg` sudah diganti foto.
- [ ] `index.html` dan `public/og.jpg` sesuai.
- [ ] `VITE_SITE_URL` di `.env` berisi alamat situs, agar pratinjau tautan memuat gambar.

`.env` ikut tersimpan di repositori dan hasil build. Jangan taruh rahasia di sana.

## Deploy

Hasil build adalah berkas statis di `dist/`. Belum ada hosting yang dipilih dan belum ada yang di-deploy.

Untuk subfolder, sertakan namanya saat build:

```bash
npx vite build --base=/nama-folder/
```

Server harus mengembalikan `index.html` untuk alamat yang bukan berkas, supaya membuka `/about` langsung tetap jalan. Contoh untuk hosting di akar domain (**belum diuji di layanan tersebut**):

| Hosting | Pengaturan |
|---|---|
| Netlify, Cloudflare Pages | berkas `public/_redirects` berisi `/* /index.html 200` |
| Vercel | `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` |
| Apache (termasuk Laragon) | `.htaccess` di folder hasil build: `FallbackResource /index.html` |
| Nginx | `try_files $uri $uri/ /index.html;` |
| GitHub Pages | salin `dist/index.html` menjadi `dist/404.html` (status HTTP tetap 404) |

Untuk subfolder, ganti `/index.html` menjadi `/nama-folder/index.html`.

`sitemap.xml` belum dibuat karena domain belum diketahui.

## Dokumentasi

PRD, progres, tabel animasi, dan daftar uji manual ada di [`docs/`](docs/).

Font Instrument Sans dan IBM Plex Mono memakai lisensi OFL (`src/assets/fonts/`).
