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

- [ ] Semua aturan validasi teruji, termasuk isian spasi saja.
- [ ] Tidak ada permintaan jaringan saat submit.
- [ ] Tidak ada teks yang menyatakan pesan sudah terkirim.
- [ ] Form bisa diselesaikan hanya dengan keyboard, error diumumkan.
- [ ] Salin email memberi umpan balik, dan tetap ada teks email bila clipboard gagal.
- [ ] Kontras label, placeholder, dan error lolos AA di latar gelap.
