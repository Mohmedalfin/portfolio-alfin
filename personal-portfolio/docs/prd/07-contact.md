# PRD 07 — Contact

**Tujuan:** menghubungi semudah mungkin, tanpa berpura-pura punya server.
**Bergantung pada:** 02, 03 (`Footer`).

## Susunan

Latar tinta. Kiri ±70%: `<h1>`, form. Kanan ±30%: email, salin email, sosial, lokasi, jam lokal. Footer varian ringkas (tanpa CTA ganda). Di mobile satu kolom, email lebih dulu.

## Form

| Field | Aturan | Atribut |
|---|---|---|
| Nama | wajib, 2–80 karakter | `autocomplete="name"` |
| Email | wajib, format email | `type="email"`, `autocomplete="email"` |
| Pesan | wajib, 20–2000 karakter | `<textarea>` |

- Label terhubung; error dalam teks, terhubung lewat `aria-describedby`; `aria-invalid`.
- Validasi saat blur dan saat submit; fokus ke field pertama yang salah.
- Aturan validasi berupa fungsi murni di `utils/`, diuji dengan `node --test`.

### Saat submit valid

Tidak ada pengiriman dan **tidak ada pesan "terkirim"**. Tampilkan: "Formulir ini belum terhubung ke server, jadi pesan Anda belum terkirim." beserta tombol yang membuka aplikasi email (`mailto:` berisi subjek dan pesan) dan tombol salin pesan. Isian tidak dihapus.

Fungsi submit dipisah di satu tempat agar kelak diganti panggilan API.

## Kriteria penerimaan

Diuji 25 Desember 2026 di Chromium pada lebar 320, 390, 810, 1024, dan 1440 px, serta `npm test`.

- [x] Semua aturan validasi teruji, termasuk isian spasi saja (7 uji `node --test`).
- [x] Tidak ada permintaan jaringan saat submit.
- [x] Tidak ada teks yang menyatakan pesan sudah terkirim.
- [x] Form bisa diselesaikan hanya dengan keyboard; fokus pindah ke field pertama yang salah dan jumlahnya diumumkan lewat `role="status"`.
- [x] Salin email memberi umpan balik; bila clipboard ditolak atau tidak ada, muncul pesan gagal dan teks email tetap terlihat.
- [x] Kontras di latar gelap: label dan placeholder 7,5:1, error 8:1.

Teks situs berbahasa Inggris, jadi kalimat "belum terkirim" ditulis: "This form is not connected to a server yet, so your message has not been sent."

**Belum dinilai:** pembaca layar sungguhan, pembukaan `mailto:` di aplikasi email Windows, Firefox, Safari, dan perangkat fisik.
