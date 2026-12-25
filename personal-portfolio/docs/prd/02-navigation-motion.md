# PRD 02 — Global Navigation & Motion Foundation

**Tujuan:** navigasi lengkap dan sistem gerak global yang tidak saling bertabrakan.
**Bergantung pada:** 01. **Aturan wajib:** [koordinasi animasi](00-architecture.md#koordinasi-animasi).

## Kebutuhan

| Modul | Perilaku | Parameter awal | Ref |
|---|---|---|---|
| Header | Nama kiri, Work · About · Contact kanan; ikut tergulung; penanda halaman aktif | titik `scale` .3s | A18 |
| Tombol menu | Muncul setelah scroll >30% viewport (desktop); di `<640` menggantikan tautan header | `scale 0→1` .4s | A17 |
| Menu overlay | Panel kanan, tepi kiri melengkung lalu meratakan, tautan menyusul, latar digelapkan | .8s `cubic-bezier(.7,0,.2,1)`, stagger 30 ms | A16 |
| Smooth scroll | Lenis, hanya pointer presisi dan tanpa reduced motion | `lerp 0.1` | A5 |
| Preloader | Kata singkat dari data, lalu tirai naik; di route lain hanya nama halaman | total ≤1.2s; sekali per sesi; dilewati dengan klik atau tombol apa pun | A1, A2 |
| Transisi | Tirai menutup, label tujuan, tirai membuka | ≤0.9s di luar waktu muat | A3 |
| Entrance | Elemen halaman naik saat tirai terbuka | `expo.out` 1s, stagger 60 ms | A4 |
| Magnetik | Tombol dan teks bergeser berbeda jarak; kembali elastis | geser maks. 20 px | A12 |
| `RoundButton` | Fill masuk dari bawah, keluar ke atas | .6s | A13 |

Utilitas: registrasi GSAP, preset timeline, `config/motion.js`, context fase aplikasi, kunci scroll berpemilik.

Tirai hanya menganimasikan `transform` (referensi memakai `top`/`height` sehingga CLS 0.38). Lengkung memakai SVG atau elips yang di-`scale`.

## Menu: aksesibilitas

- Tombol berupa `<button>` dengan `aria-expanded` dan `aria-controls`.
- Saat tertutup panel `inert`; saat terbuka konten lain `inert`, fokus masuk ke panel.
- Tutup dengan tombol, klik latar, Escape, atau memilih tautan; fokus kembali ke pemicu.

## Kriteria penerimaan

Hasil pengujian 25 Desember 2026, Chromium, build `preview`.

- [x] Menu bisa dibuka, dijelajahi, dan ditutup hanya dengan keyboard.
- [x] Tab tidak pernah mencapai elemen yang tidak terlihat.
- [x] Preloader tampil sekali per sesi dan bisa dilewati; tidak tampil saat reduced motion. Terukur 1,18–1,19s di Home, 0,97s di halaman lain.
- [x] CLS ≤0.1 (terukur ≤0,002).
- [x] Setelah transisi: scroll di atas, fokus di `<h1>`, judul dokumen berubah. Durasi tirai terukur 0,88–0,90s; 0,15s saat reduced motion.
- [x] Back/forward, klik cepat beruntun, dan Ctrl+klik tidak membuat tirai macet.
- [x] Setelah 40 kali pindah halaman: listener tetap 245, tween global tetap 1, node DOM 220–225; heap naik 6,5 → 7,1 MB.
- [x] Menu, preloader, dan transisi tidak meninggalkan scroll terkunci.
- [x] JavaScript awal ≤180 KB gzip (160 KB).

Belum dinilai: rasa gerak di mata manusia, Firefox, Safari, dan perangkat fisik.

## Risiko

R3, R4, R5, R6 di [roadmap](00-roadmap.md#risiko-teknis). Ini modul paling berisiko; semua phase berikutnya bergantung padanya.
