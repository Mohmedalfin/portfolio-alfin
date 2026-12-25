# Daftar uji manual

Untuk pemilik: lingkungan pengembangan hanya punya Chromium, jadi Firefox, Safari, dan perangkat fisik **belum** dinyatakan lolos.

Jalankan versi produksi di komputer:

```bash
npm run build
```

```bash
npm run preview -- --host
```

Ponsel pada Wi-Fi yang sama membuka alamat `Network` yang tampil di terminal.

## Perangkat

| Perangkat | Sudah diuji | Catatan |
|---|---|---|
| Firefox (desktop) | [ ] | |
| Safari macOS | [ ] | |
| iOS Safari | [ ] | |
| Chrome Android | [ ] | |
| Chrome/Edge Windows | [ ] | |

## Langkah di setiap perangkat

1. [ ] Buka Home di tab baru: layar pembuka tampil sekali, lalu hilang. Muat ulang: tidak tampil lagi.
2. [ ] Hero: wajah tidak tertutup teks atau tombol, baik tegak maupun miring.
3. [ ] Scroll Home: nama berjalan, lengkung footer merata, tidak ada scroll ke samping.
4. [ ] Menu (ponsel, atau tombol bulat setelah scroll): buka, geser isinya bila layar pendek, tutup.
5. [ ] Work: filter kategori; di desktop arahkan mouse ke baris (preview mengikuti) dan ganti list/grid.
6. [ ] Detail proyek: blok kode bisa digeser ke samping; "Next project" berpindah ke atas halaman.
7. [ ] About: foto tidak gepeng; tautan proyek pada keahlian benar.
8. [ ] Contact: kosongkan form lalu kirim (error tampil); isi benar (tertulis pesan belum terkirim).
9. [ ] Contact: "Open in email app" membuka aplikasi email dengan subjek dan isi yang benar.
10. [ ] Contact: "Copy email" menyalin alamat. Lewat `http://` alamat IP, salin memang ditolak browser dan muncul pesan gagal.
11. [ ] Tombol back dan forward kembali ke halaman dan posisi yang benar.
12. [ ] Aktifkan "kurangi gerakan" di sistem: tidak ada animasi, semua isi tetap terlihat.
13. [ ] Perbesar 200%: tidak ada teks terpotong atau bertumpuk.

## Khusus aksesibilitas

- [ ] Selesaikan langkah 5, 6, dan 8 hanya dengan keyboard.
- [ ] Dengarkan satu putaran dengan pembaca layar (VoiceOver, TalkBack, atau NVDA): judul halaman terbaca setelah pindah, error form diumumkan.

## Penilaian rasa gerak (Phase 09)

Nilai dengan mouse dan di ponsel; tulis yang terasa terlalu cepat, lambat, atau berlebihan.

- [ ] Layar pembuka: tidak terasa menghambat.
- [ ] Pindah halaman (Home, Work, About, Contact): tirai mulus, nama tujuan sempat terbaca.
- [ ] Scroll Home: parallax foto, marquee, dan lengkung footer halus.
- [ ] Tombol magnetik: tarikan dan pantulannya pas.
- [ ] Preview proyek di Work: mengikuti pointer tanpa terasa tertinggal.
- [ ] Menu: buka dan tutup terasa satu keluarga dengan transisi halaman.
