# 06 — UX dan Interaction Design

## User journey

| Tahap | Yang dialami [O] | Tujuan desain [E] | Gesekan |
|---|---|---|---|
| 1. Datang | Layar gelap, sapaan bergantian ±4s | Antisipasi, karakter | Tidak bisa dilewati; berulang tiap muat Home |
| 2. Hero | Wajah, peran, nama berjalan, lokasi | "Siapa dan apa" dalam sekali lihat | Nama tidak pernah terbaca utuh sekaligus di satu frame |
| 3. Scroll | Klaim muncul per kata; tombol "About me" | Posisi dan diferensiasi | – |
| 4. Karya | Daftar; hover memunculkan gambar | Pemindaian cepat, rasa ingin tahu | Tanpa hover, daftar tidak punya visual |
| 5. Detail | Judul, meta, visual penuh, "Live site" | Membuktikan kualitas | Tidak ada masalah, proses, atau hasil |
| 6. Lanjut | "Next case" | Menjaga eksplorasi | – |
| 7. Kontak | Footer di tiap halaman, atau `/contact` | Konversi tanpa mencari | Form 5 field wajib semua kecuali honeypot |

**Jarak ke kontak:** 1 klik dari mana pun (nav di atas, menu setelah scroll, atau footer).

## Navigasi dan feedback

| Aksi | Feedback | Waktu |
|---|---|---|
| Hover nav | titik muncul, tombol tertarik | segera |
| Hover tombol | fill biru + magnetik | .6s |
| Hover proyek | gambar, lencana "View", baris meredup | .4s |
| Tekan | lencana membesar | .4s |
| Klik tautan | tirai + nama tujuan | ±0.6s sebelum tirai terlihat (menunggu HTML) |
| Halaman aktif | titik di bawah nav dan di menu | menetap |
| Filter | angka jumlah di tombol; fade + gulir ke atas | .7s |

Celah: tidak ada indikasi apa pun selama ±0.6s antara klik dan tirai [O].

## Animasi dan keterbacaan

Mendukung: teks diam ketika dibaca; reveal selesai ±1.5s; gerak terus-menerus hanya pada nama dan globe; hover meredupkan konten lain sehingga fokus jelas.

Mengganggu: nama 216 px bergerak menimpa foto; preview menutupi judul tetangga; konten menunggu preloader.

## Adaptasi touchscreen

| Desktop | Di sentuh [O][K] |
|---|---|
| Smooth scroll | scroll native |
| Preview + lencana | disembunyikan ≤540 px; diganti kartu bergambar ≤1024 px |
| Magnetik | listener hanya dipasang jika lebar >540 px (deteksi lebar, bukan jenis pointer) |
| Nav 3 tautan | "• Menu" satu tombol ≤540 px |
| Parallax/rotasi footer | disederhanakan ≤720 px |
| Pill email/telepon | tombol selebar layar |

Celah: iPad lanskap (lihat [03](03-layout-analysis.md#perilaku-responsif)).

## Aksesibilitas

### Uji keyboard [O]

- Delapan tekan Tab pertama fokus ke tautan menu **yang tersembunyi di luar layar**.
- Tautan navigasi **tidak menampilkan indikator fokus** (`outline:0`); baris proyek hanya memakai outline bawaan tipis.
- Fokus ke konten di bawah layar **tidak menggulir halaman**, akibat scroll berbasis transform.
- Tombol menu bulat, tombol "Menu" mobile, dan filter Work adalah `<div>`, **tidak bisa difokus** [K]. Menu overlay tidak bisa dibuka dengan keyboard.
- Escape menutup menu (bagus). Tidak ada focus trap, `aria-expanded`, atau skip link.

### Semantik [O][K]

- Tidak ada elemen `<nav>`, tidak ada `aria-label`.
- Satu-satunya `<img>` tanpa `alt`; thumbnail berupa CSS background sehingga tidak punya teks alternatif.
- H1 terduplikasi oleh klon marquee; H4/H5 dipakai untuk gaya, bukan struktur.
- Field form tanpa `<label>` yang terhubung dan tanpa `autocomplete`.
- `maximum-scale=1` membatasi zoom di sebagian perangkat.

### Gerak

`prefers-reduced-motion: reduce` **diabaikan**: smooth scroll tetap aktif dan marquee tetap 116 px/s [O].

### Kontras (dihitung dari token)

| Kombinasi | Rasio | WCAG AA teks normal |
|---|---|---|
| `#1C1D20` di putih | 16.85 | lolos |
| Putih di biru `#455CE9` | 5.30 | lolos |
| Putih di abu hero `#999D9E`² | 2.74 | **gagal** (termasuk teks besar) |
| Label 50% di putih, 10 px | 3.27 | **gagal** |
| Label 50% di gelap | 5.15 | lolos |
| Placeholder 33% di gelap | 3.02 | **gagal** |
| Baris saat hover (33%) | 2.07 | gagal, sementara/dekoratif |

² Latar aktual berupa foto; nilai ini dari warna latar token.

## Kelebihan, kelemahan, peningkatan

| Kelebihan | Kelemahan | Peningkatan untuk situs Anda [R] |
|---|---|---|
| Identitas kuat dan konsisten | Preloader panjang tanpa lewati | ≤1.5s, sekali per sesi, bisa dilewati |
| Daftar proyek mudah dipindai | Visual bergantung pada hover | Thumbnail kecil selalu tampil di sentuh |
| Kontak mudah dicapai | Keyboard praktis tidak bisa dipakai | Elemen asli, focus ring, focus trap |
| Feedback hover jelas | Reduced motion diabaikan | Mode tenang penuh |
| Mobile dirancang ulang | Studi kasus tanpa narasi | Masalah → peran → solusi → hasil |
| Transisi memberi konteks tujuan | Jeda tanpa umpan balik saat klik | Mulai tirai segera, muat paralel; prefetch saat hover |
| Kredit nama interaktif | Filter tidak punya URL | `?kategori=` agar bisa dibagikan |
