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

- [ ] Tidak ada durasi atau easing mentah di komponen.
- [ ] Scroll 4 detik di Home tanpa frame >50 ms pada CPU 4× lebih lambat.
- [ ] Tidak ada properti layout (`top`, `left`, `width`, `height`) yang dianimasikan, atau pengecualiannya dicatat beserta alasan.
- [ ] Listener, tween, ScrollTrigger, dan timer stabil setelah 20 kali pindah halaman.
- [ ] Penilaian rasa gerak oleh pemilik (tidak bisa dinilai dari screenshot).
