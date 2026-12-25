# PRD 09 — Animation Refinement

**Tujuan:** gerak terasa satu keluarga, responsif, dan bersih.
**Bergantung pada:** 08. Tidak menambah jenis animasi baru.

## Pekerjaan

1. Tabel semua animasi: trigger, durasi, easing, stagger, pemilik, cleanup.
2. Samakan ke token; hapus nilai yang ditulis langsung di komponen.
3. Sinkronisasi scroll setelah font dan gambar selesai dimuat serta saat resize.
4. Setel hover, magnetik, dan preview di 60 Hz dan 120 Hz.
5. Uji interupsi: hover cepat, resize saat menu terbuka, pindah halaman saat animasi berjalan, tab disembunyikan.
6. Profil performa dengan CPU diperlambat 4×.
7. Bandingkan dengan [tabel identitas](00-master.md#identitas-agar-bukan-klon).

## Kriteria penerimaan

Diuji 25 Desember 2026 di Chromium headless (render software, tanpa GPU).

- [x] Tidak ada durasi atau easing mentah di komponen. Daftarnya di [`../motion/animation-table.md`](../motion/animation-table.md).
- [ ] Scroll 4 detik di Home tanpa frame >50 ms pada CPU 4× lebih lambat. Ponsel terpenuhi (≤34 ms). Desktop **tidak selalu**: pengulangan di Phase 10 menemukan 1–3 frame 60–100 ms pada sebagian run, pada build sebelum maupun sesudah Phase 10. Centang di Phase 09 berdasar satu run saja.
- [x] Tidak ada properti layout (`top`, `left`, `width`, `height`) yang dianimasikan.
- [x] Listener (451), tween (11), ScrollTrigger (8), dan timer (2) tetap pada navigasi ke-10, 20, dan 30.
- [ ] Penilaian rasa gerak oleh pemilik (tidak bisa dinilai dari screenshot).

## Hasil

- **60 Hz dan frekuensi tinggi:** pada ±60 dan ±170 frame per detik, kecepatan marquee sama (117 px/s) dan preview mencapai 90% jarak dalam 115–125 ms. Nilai animasi tidak perlu diubah.
- **Sinkronisasi scroll:** posisi ScrollTrigger tepat setelah muat, resize, filter, dan setelah gambar lazy termuat.
- **Interupsi:** hover cepat, resize saat menu atau transisi, back/forward beruntun, dan halaman dibekukan di tengah transisi atau intro tidak meninggalkan tirai, kunci scroll, atau elemen tersembunyi.
- **Transisi pada CPU 4×:** masih ada frame >50 ms saat tirai bergerak. Dalam 15 transisi, jumlahnya turun dari 17–29 menjadi 11–13 setelah tirai menunggu dua frame; frame terlama tetap 133–167 ms.
- **Identitas:** tidak ada gradient, glow, glassmorphism, atau card membulat; bentuk bulat hanya pada tombol, lencana, dan titik. Kata preloader, baris status, dan teks berasal dari data proyek ini.
