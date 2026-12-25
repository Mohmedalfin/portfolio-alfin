# 04 — Breakdown Animasi dan Motion

Parameter diambil dari `index-new.js` dan CSS [K], lalu diperiksa di browser [O]. Kurva easing ditulis seperti di sumbernya.

## Bahasa gerak

| Jenis gerak | Easing | Durasi |
|---|---|---|
| Hover dan perubahan kecil (CSS) | `cubic-bezier(.7,0,.3,1)` | .3–.5s |
| Panel menu | `cubic-bezier(.7,0,.2,1)` | .8–.85s |
| Muncul (elemen "lahir") | `cubic-bezier(.34,1,.64,1)` | .4s |
| Hilang | `cubic-bezier(.36,0,.66,0)` | .4s |
| Entrance konten | `Expo.easeOut` / `expo.out` | 1–1.75s |
| Tirai masuk/keluar | `Power4.easeIn` → `Power3/4.easeInOut` | .5–.8s |
| Magnetik | `Power4.easeOut`, lepas `Elastic.easeOut` | 1.5s |

Pola kunci: **masuk cepat lalu melambat panjang**, keluar lebih singkat, dan elemen berurutan diberi jeda sangat kecil (10–70 ms).

## Daftar animasi

Kolom Tujuan adalah interpretasi [E].

| # | Animasi | Tujuan | Trigger | Dipakai di |
|---|---|---|---|---|
| A1 | Preloader multibahasa | Pembuka berkarakter, menutupi muat | Muat pertama Home | Home |
| A2 | Preloader nama halaman | Memberi tahu halaman yang dibuka | Muat pertama halaman lain | Lainnya |
| A3 | Transisi halaman lengkung | Menyamarkan pergantian konten | Klik tautan internal | Semua |
| A4 | Entrance konten | Menyambung tirai dengan isi | Setelah A1–A3 | Semua |
| A5 | Smooth/momentum scroll | Scroll terasa berbobot | Wheel | Desktop |
| A6 | Parallax | Kedalaman antarlapisan | Scroll | Hero, media, footer |
| A7 | Marquee nama | Identitas; mengisi hero dengan gerak | Selalu; arah mengikuti scroll | Home |
| A8 | Text reveal per kata | Menuntun mata membaca klaim | Masuk viewport | Intro Home |
| A9 | Fade-in naik | Menampilkan teks pendukung belakangan | Masuk viewport | Intro |
| A10 | Lengkung footer mengempis | Transisi ke footer terasa elastis | Scroll (scrub) | Semua footer |
| A11 | Rotasi panah, globe, lencana; warna latar | Mengikat dekorasi ke posisi baca | Scroll (scrub) | Home, About |
| A12 | Tombol magnetik | Tombol terasa responsif, mengundang klik | Mouse di atas tombol | Semua tombol |
| A13 | Fill tombol | Konfirmasi hover | Hover | Tombol |
| A14 | Preview proyek mengikuti mouse | Visual proyek tanpa mengotori daftar | Hover baris | Home, Work |
| A15 | Cursor "View"/"Next case" | Memberi tahu baris bisa dibuka | Hover proyek | Home, Work, case |
| A16 | Menu panel | Navigasi tanpa meninggalkan halaman | Klik tombol menu | Semua |
| A17 | Tombol menu muncul | Menu tersedia setelah nav hilang | Scroll >30% viewport | Semua |
| A18 | Micro-interaction | Feedback kecil, sentuhan personal | Hover/fokus | Nav, kredit, tautan, baris, kartu |
| A19 | Filter dan ganti tampilan | Perubahan isi tidak menyentak | Klik | Work |
| A20 | Loop CSS (globe, titik) | Kesan hidup saat diam | Selalu | Home, About |

---

### A1. Preloader multibahasa

Sapaan dalam banyak bahasa juga memberi kesan "internasional" [E].

| Waktu (dari awal timeline) | Elemen | Perubahan |
|---|---|---|
| 0s | `main .once-in` | `y: 50vh` (≤540 px: `10vh`); scroll dikunci, cursor `wait` |
| 0.5–1.3s | blok kata | `opacity 0→1`, `Power4.easeOut`, .8s; "Hello" lebih dulu tampil |
| 0.9–2.0s | 8 sapaan | bergantian, tiap **150 ms**, potong langsung (durasi .01s) |
| ±2.1s | "Hallo" | sapaan terakhir ditahan |
| 2.3–3.1s | tirai | `top 0→-100%`, .8s, `Power4.easeInOut` |
| 2.3–3.3s | lengkung bawah | `height 10vh→0`, 1s, `Power4.easeInOut` |
| 2.5–4.2s | konten | `y→0`, 1.5s, `Expo.easeOut`, stagger .07s |

Urutan kata: Hello, Bonjour, स्वागत हे, Ciao, Olá, おい, Hallå, Guten tag, Hallo.

[O] Sapaan berganti tepat tiap 150 ms; tirai bergerak ±2.3s setelah timeline mulai dan hilang ±0.6s kemudian. Screenshot [01](screenshots/01-preloader-greeting.jpg), [02](screenshots/02-preloader-curtain.jpg). Animasi ini diputar ulang setiap kali Home dimuat langsung [K].

**Cara kerja:** satu GSAP timeline. Lengkung adalah elips besar (`border-radius:50%`) di dalam wadah `overflow:hidden`; mengecilkan tinggi wadah membuat tepinya tampak meratakan diri. Tanpa SVG.

### A2. Preloader halaman lain

Tidak ada sapaan. Nama halaman sudah tampil, tirai naik .8s setelah jeda .5s; konten `y→0` 1s `Expo.easeOut` stagger .05s [K].

### A3. Transisi halaman

| Fase | Waktu | Perubahan |
|---|---|---|
| Masuk | 0–0.5s | tirai `top 100%→0`, `Power4.easeIn` |
| | 0–0.4s | lengkung atas `0→10vh` (tepi depan cembung) |
| Label | 0.55–1.35s | nama halaman `opacity 0→1`, `y 0→-50px`, `Power4.easeOut` |
| Keluar | 1.15–1.95s | tirai `top 0→-100%`, `Power3.easeInOut` |
| | 1.15–1.75s | nama memudar |
| | 1.35–2.2s | lengkung bawah `10vh→0` |
| Konten | mulai +0.8s dari fase *enter* | `y 50vh→0` (≤540: `20vh`), 1s, `Expo.easeOut`, stagger .05 |

**Trigger dan hubungan:** Barba `sync:true`. `leave` memulai tirai, menunggu 495 ms, menghapus container lama; `enter` menjalankan A4 dan menyalin kata-kata preloader dari HTML halaman tujuan. ScrollTrigger dan Locomotive dimatikan lalu dibuat ulang [K].

[O] Dari klik ke tirai terlihat ±0.6s (HTML halaman tujuan diambil dulu), selesai ±2.7s. Screenshot [09](screenshots/09-page-transition.jpg).

### A4. Entrance konten

Elemen ber-class `.once-in` naik dari bawah saat tirai terbuka, sehingga tirai dan konten terasa satu gerakan. `clearProps` membersihkan inline style sesudahnya [K].

### A5. Smooth scroll

Locomotive Scroll 4.1.3, `smooth:true`, `lerp 0.1` [K]. Setiap frame, posisi tampilan mendekati target 10%, lalu section digeser dengan `transform`.

- [O] Satu klik roda = 48 px di Linux/Mac (pengali .4; di Windows 1.0) dan gerak selesai ±0.7s.
- Nonaktif pada tablet (<1024 px) dan smartphone; scroll native dipakai [K][O].
- Scroll dikunci saat preloader, transisi, dan menu terbuka.

### A6. Parallax

Rumus terverifikasi [O]: `offset = scroll × speed × −0.1` (untuk `data-scroll-position="top"`).

| Elemen | `data-scroll-speed` | Arah dan efek |
|---|---|---|
| Foto hero | -3 | turun 0.3 px per px scroll (tertinggal) |
| Nama hero (horizontal) | 4 | ke kiri 0.4 px per px scroll |
| Teks dekat panah | 1 | sedikit lebih cepat |
| Tombol "About me" | 2 | lebih cepat dari teksnya |
| Footer | -4 (posisi bawah) | footer "tersingkap" dari balik konten (-235 px → 0) |
| Media studi kasus | -4 … 2.5 | kedalaman antarblok |

### A7. Marquee nama

- Teks digandakan; `xPercent 0→-100`, 18s, linear, `repeat:-1`.
- Kecepatan terukur **116 px/s** pada 1440 px (lebar 2085 px / 18s) [O].
- Scroll turun → ke kiri, scroll naik → ke kanan. `timeScale` ditween antara 1 dan -1 sehingga pembalikan tidak menyentak [K][O].
- Ditambah parallax horizontal A6 di wadah luarnya.

### A8. Text reveal

Skrip membungkus tiap kata dengan dua `span` (luar `overflow:hidden`). Kata dalam: `y 100%→0`, 1s, `power3.out`, stagger .01s. `start:"0% 100%"`, `toggleActions:'play none none reset'`, jadi diputar ulang setelah kembali ke atas [K]. [O] 24 kata; kata pertama mulai ±0.4s setelah scroll dimulai, semua diam ±1.5s.

### A9. Fade-in

`y 2em→0`, `opacity 0→1`, 1.75s, `expo.out`, `start:"0% 110%"` [K].

### A10. Lengkung footer

`height 10vh→0` (mobile 7.5vh), linear, `scrub:0`, dari footer mulai terlihat sampai dasar halaman. [O] 90 → 61 → 0 px. Screenshot [06](screenshots/06-home-footer-curve.jpg). Tujuan: transisi terang-ke-gelap terasa elastis. Panah footer berputar 15°→0° bersamaan.

### A11. Rotasi dan warna berbasis scroll (desktop ≥721 px)

| Elemen | Perubahan | Terukur [O] |
|---|---|---|
| Panah hero | 0°→90° | 0, 58, 90 |
| Globe hero | 0°→90° | ±5° tiap 48 px |
| Panah About | -45°→60° | -45, -24, 20, 60 |
| Lencana Awwwards | 0°→-90° | 0, -42, -90 |
| Latar About | `#FFF→#E9EAEB` | ya |

Semua `scrub`, linear.

### A12. Tombol magnetik

```
x = ((mouseX - left) / width  - 0.5) * strength
y = ((mouseY - top)  / height - 0.5) * strength
```

| Tombol | `strength` tombol / teks |
|---|---|
| Bulat besar | 100 / 50 |
| Menu bulat | 50 / 25 |
| Filter pill | 25 / 15 |
| Tautan menu | 24 / 12 |
| Nav atas | 20 / 10 |

- `gsap.to` 1.5s `Power4.easeOut`; lepas: kembali ke 0 dengan `Elastic.easeOut` 1.5s.
- Teks bergerak setengah jarak tombol, sehingga tampak berlapis.
- [O] Pada 0.25 dari pusat: tombol bergeser 24.5 px, teks 12.3 px (sesuai rumus). Saat dilepas sempat melewati titik nol (-8.8 px).
- Aktif hanya jika lebar >540 px.

### A13. Fill tombol

Lingkaran biru di dalam tombol: masuk `y 76%→0%`, keluar `0%→-76%`, .6s `Power2.easeInOut`. Selalu masuk dari bawah dan keluar ke atas, sehingga arahnya konsisten. Warna teks berubah .3s [K]. [O] `translateY` +240 → 0 → -263 px.

### A14. Preview proyek

| Bagian | Perilaku |
|---|---|
| Muncul/hilang | lebar `0 → clamp(10em,27.5vw,25em)` (396 px), .4s, easing muncul/hilang |
| Ganti proyek | strip gambar `translateY` ke indeks, .6s `Power2.easeInOut` (efek slide antar gambar) |
| Ikut mouse | interpolasi: gambar `/12`, titik biru `/7`, label `/6` per tick |

Perbedaan faktor membuat tiga lapisan menyusul bergantian [K]. [O] Setelah mouse berpindah 400 px, gambar mencapai ±89% jarak dalam ±0.4s; titik dan label lebih cepat. Screenshot [05](screenshots/05-home-project-hover.jpg).

[E] Karena faktor diterapkan per tick tanpa delta waktu, gerak akan terasa lebih cepat di layar 120 Hz daripada 60 Hz.

### A15. Cursor badge

Cursor sistem **tetap ada**; yang ditambahkan adalah lencana pengikut.

| Keadaan | Ukuran @1440 [O] |
|---|---|
| Baris daftar ("View") | 79 px |
| Kartu/next case (`active-big`) | 131 px |
| Ditekan | 111 px pada baris (×1.4) |

### A16. Menu panel

| Elemen | Perubahan | Timing |
|---|---|---|
| Panel | `translateX(100%+6vw → 0)` | .8s |
| Lengkung tepi kiri | lebar `6vw→0` | .85s |
| Tautan | `translateX(15vw→0)` | .8s, delay 0/.03/.06/.09s |
| Overlay | opacity `0→.35` | .8s |
| Ikon | dua garis → silang, latar jadi biru | .3s |

Menutup: tombol, klik overlay, atau Escape [O][K]. Di mobile isi panel diberi delay tambahan .1s. Semuanya CSS transition yang dipicu satu class `nav-active`. Screenshot [08](screenshots/08-menu-open.jpg).

### A17. Tombol menu muncul

`scale 0→1`, .4s `cubic-bezier(.34,1.5,.64,1)` (sedikit overshoot) setelah scroll melewati 30% viewport; menghilang saat kembali ke atas [K][O].

### A18. Micro-interaction

| Target | Efek |
|---|---|
| Nav | titik `scale 0→1` di bawah teks; titik halaman aktif hilang saat item lain di-hover |
| Kredit kiri atas | © berputar 360°; "Code by Dennis" bergeser menjadi "Dennis Snellenberg" (.5s) |
| Tautan sosial | garis bawah `scaleX 0→1` |
| Baris proyek | opacity .33; judul geser kiri ±19 px, layanan geser kanan ±12 px [O] |
| Kartu proyek | gambar `scale 1.025`, .5s |
| Next case | judul opacity .25; thumbnail naik `translateY 30%→0` |
| Label form | meredup saat field terisi |

### A19. Filter Work

0 ms: item `opacity 0` (.25s) dan scroll dikunci → 300 ms: ganti isi, gulir ke atas (700 ms, `[.7,0,.35,1]`), item masuk dari `translateY(5em)` → 700 ms: selesai, hitung ulang scroll [K].

### A20. Loop CSS

Globe semu-3D (bingkai ±15° per 5.4s; meridian 2.7s), denyut warna pada lingkaran About saat hover (6s), tiga titik muncul bergantian di teks About (2s) [K].

## Bagaimana semuanya dikombinasikan

1. **Satu gerak besar pada satu waktu.** Tirai, lalu konten; bukan bersamaan dengan efek lain.
2. **Overlap, bukan antre.** Fase berikutnya mulai sebelum yang sebelumnya selesai (`"-=.8"`).
3. **Bentuk yang sama di mana-mana**: lengkung untuk tirai, menu, dan footer.
4. **Amplitudo kecil** untuk interaksi yang sering (10–25 px), besar hanya untuk transisi yang jarang.
5. **Terikat input**: marquee, parallax, dan lengkung mengikuti scroll; magnetik dan preview mengikuti mouse.

## Yang tidak ditemukan

Momentum drag, scroll horizontal (ada markup `horizontal-items` yang dikomentari), image reveal dengan mask/clip-path, split per huruf, WebGL/canvas, animasi SVG path, custom cursor pengganti.

## Pendekatan implementasi yang disarankan [R]

| Animasi | Pendekatan |
|---|---|
| A1–A3 | Satu GSAP timeline per fase; hanya `transform` dan `opacity` (jangan `top`/`height`, lihat [05](05-technical-analysis.md#performa)). Lengkung: SVG `path` atau elips yang di-`scaleY`. |
| A5 | Lenis (scroll native) alih-alih menggeser section | Scroll terasa berbobot |
| A6, A10, A11 | ScrollTrigger `scrub`; atau CSS scroll-driven animations sebagai progressive enhancement |
| A7 | Komponen marquee dengan `ticker` GSAP, berhenti saat di luar viewport | Identitas; mengisi hero dengan gerak |
| A8 | GSAP SplitText (kini gratis), dengan teks asli tetap terbaca screen reader | Menuntun mata membaca klaim |
| A12, A14, A15 | `gsap.quickTo`, satu `pointermove` bersama, aktif hanya di `(hover:hover) and (pointer:fine)` |
| A13, A16, A18 | CSS transition saja |
