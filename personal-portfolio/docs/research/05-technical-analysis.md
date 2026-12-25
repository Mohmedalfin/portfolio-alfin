# 05 — Analisis Teknis

## Teknologi yang teridentifikasi

| Teknologi | Versi | Bukti |
|---|---|---|
| Kirby CMS (PHP) | tidak diketahui | `robots.txt` melarang `/kirby/`, pola URL `/media/pages/...` [K]; header `X-Powered-By: PHP/8.2.37` [O]. Identifikasi Kirby: keyakinan tinggi, inferensi dari pola. |
| Apache | – | header `Server` [O] |
| GSAP + ScrollTrigger | 3.9.1 | tag `<script>` cdnjs [K] |
| Barba.js | 2.10.3 | tag `<script>` aktif (dua versi lain dikomentari) [K] |
| Locomotive Scroll | 4.1.3 | komentar header CSS, `data-scroll-*` [K] |
| jQuery | 3.5.1 | tag `<script>` [K] |
| vanilla-lazyload | 17.6.1 | tag `<script>` [K] |
| js-cookie | 2.2.0 | tag `<script>` [K] |
| Google Analytics 4 | – | `gtag.js` [K] |
| Neue Montreal (OTF) | – | `@font-face` [K] |

**Tidak ditemukan:** framework komponen (React/Vue/Svelte), bundler, preprocessor yang terlihat, WebGL, Lottie.

## Arsitektur

- **Rendering:** HTML lengkap dari server. Konten terbaca tanpa framework JS.
- **JavaScript:** satu file global (`index-new.js`, ±1.400 baris) berisi fungsi `init*()` yang dipanggil ulang lewat `initScript()` setiap pindah halaman.
- **"Komponen":** konvensi class CSS dan atribut data (`.magnetic[data-strength]`, `.lazy[data-bg]`, `[data-scroll-speed]`). Deklaratif dan mudah dipakai ulang, tetapi tanpa siklus hidup.
- **CSS:** lima file global; custom properties untuk token; unit fluid (`clamp`, `vw`, `em`).

### Siklus pindah halaman [K]

```
klik → Barba ambil HTML
  before       html.is-transitioning
  leave        tirai masuk (scroll.stop) → tunggu 495ms → hapus container lama
  beforeEnter  kill semua ScrollTrigger → destroy & init Locomotive → initScript()
  enter        tirai keluar, entrance konten, salin kata preloader
  after        scroll.init()
```

### Scroll management

Locomotive menggeser tiap `[data-scroll-section]` dengan `transform`. ScrollTrigger dihubungkan lewat `scrollerProxy`, dengan `scroll.on('scroll', ScrollTrigger.update)`. Pada perangkat sentuh, smooth scroll mati dan ScrollTrigger memakai scroll biasa.

### Event handling

jQuery untuk klik/hover, `addEventListener` untuk magnetik, `ScrollTrigger.matchMedia` untuk pemisahan desktop (≥721 px) dan mobile. Deteksi sentuh (`ontouchstart`/`maxTouchPoints`) hanya menambah class `.touch`.

### Asset management

- Thumbnail: ukuran turunan 810×810 q72 dari CMS, dimuat sebagai **CSS background** lewat lazyload.
- Foto hero: satu JPEG 3000×3141 (136 KB) untuk semua perangkat, tanpa `srcset` [O].
- Video studi kasus: `loop muted playsinline`, diputar/dijeda oleh ScrollTrigger saat masuk/keluar viewport. Sebagian berformat `.mov` [K]; [E] risiko dukungan browser tidak merata.
- Font di-`preload`, `font-display:auto`.
- Aset tidak mengirim `Cache-Control` atau `Expires` [O].

## Performa

Kondisi: Chromium headless, jaringan pusat data, library CDN disajikan lokal, satu kali jalan.

| Halaman | FCP | LCP | CLS | Request | Transfer |
|---|---|---|---|---|---|
| Home, desktop (2 kali jalan) | 1.1–1.7s | 1.3–2.1s | **0.376** | 21 | ±627 KB |
| Work | 1.1s | 1.1s | **0.377** | 27 | ±769 KB |
| About | 1.1s | 1.7s | **0.378** | 18 | ±671 KB |
| Case `twice` (awal) | 1.2s | 1.2s | **0.377** | 26 | ±1.780 KB (video belum penuh) |
| Home, mobile throttled¹ | 1.3s | 1.8s | **0.561** | 17 | ±455 KB |

¹ CPU 4× lebih lambat, 1.6 Mbps, RTT 150 ms. Library yang disajikan lokal tidak kena throttle, jadi angka ini terlalu optimistis. Long task total 442 ms (desktop: 50–60 ms).

- Skrip ±237 KB; library CDN terhitung **tanpa kompresi**, lewat CDN asli lebih kecil.
- Scroll 4 detik: p50 16.7 ms, p95 16.8 ms, tidak ada frame >33 ms. Server riset kuat; ini bukan bukti untuk perangkat murah.
- **CLS buruk (>0.25) seluruhnya berasal dari preloader** yang menganimasikan `top` dan `height`. Sumber layout-shift terbesar: `.loading-screen`, `.rounded-div-wrap` [O].
- **LCP menyesatkan:** elemen "tercat" di balik tirai. Konten baru terlihat ±3.3–4.2s setelah timeline mulai di Home.

## Masalah yang ditemukan

| # | Masalah | Bukti |
|---|---|---|
| T1 | **Listener dan timer menumpuk** tiap pindah halaman | [O] lihat tabel di bawah |
| T2 | `window.onresize = scroll.update();` memanggil fungsi seketika dan menetapkan `undefined` | [K] |
| T3 | Loop cursor `gsap.to({}, 0.0083, {repeat:-1})` dibuat ulang tanpa dimatikan | [K][O] |
| T4 | `setInterval` jam footer tidak pernah di-`clear` | [K][O] |
| T5 | Animasi `top`/`height`/`width`/`font-size` (preloader, preview, cursor, footer) memicu layout | [K][O] |
| T6 | Smoothing cursor tidak memakai delta waktu | [K], efek [E] |
| T7 | Tidak ada penanganan `prefers-reduced-motion` di CSS maupun JS | [K][O] |

Setelah 6 kali pindah halaman:

| Hitungan | Awal | Akhir |
|---|---|---|
| `setInterval` dibuat (kumulatif) | 2 | 8 |
| Listener `keydown` jQuery di `document` | 1 | 7 |
| Listener `mousemove` jQuery di `document` | 1 | 7 |
| Pendaftaran listener `resize` di `window` (kumulatif, belum tentu semua aktif) | 5 | 29 |
| Anak langsung timeline global GSAP | 4 | 18 |
| Tween berulang tanpa akhir | 1 | 3 |

Sebaliknya, ScrollTrigger dibersihkan dengan benar (jumlahnya tetap 2–8). Dalam sesi singkat tidak terlihat gangguan, tetapi ini pola kebocoran yang harus dicegah di proyek Anda.

## Kompatibilitas browser

Tidak diuji di luar Chromium. Risiko yang terlihat di kode [E]: toolbar dinamis iOS (ditangani dengan `--vh`), format `.mov`, pengali wheel berbeda per platform (Windows vs lainnya, Firefox ×50), dan `scrollerProxy` yang rawan jitter.

## Rekomendasi teknologi [R]

Ini kandidat, **bukan keputusan final**; keputusan diambil saat perencanaan.

| Kebutuhan | Rekomendasi utama | Alternatif | Alasan |
|---|---|---|---|
| Framework | **Astro** 7 (statis, island) | Next.js 16 (jika ingin React/SSR) | Portofolio dominan statis; JS minim; komponen rapi |
| Styling | Tailwind (sudah dipakai di repo; naikkan ke v4) + CSS variables | CSS Modules | Melanjutkan keahlian yang ada |
| Animasi | **GSAP 3.15** (ScrollTrigger, SplitText) | Motion 15 | Timeline presisi; lisensi standar gratis (bukan MIT) |
| Scroll | **Lenis** 1.3 (MIT) | Locomotive Scroll 5 | Membungkus scroll native; `sticky`, anchor, keyboard tetap bekerja |
| Transisi | View Transitions Astro (`ClientRouter`) + tirai GSAP | Barba.js 2.10.3 | Siklus hidup bawaan; paket Barba di npm tidak berubah sejak Agustus 2024 |
| Konten | File Markdown/MDX bertipe (content collections) | Headless CMS | Proyek sedikit; tanpa server |
| Gambar | Komponen image bawaan (AVIF/WebP, `srcset`) | – | |
| Hosting | GitHub Pages (sudah aktif) atau Vercel/Netlify | – | |

### Struktur modular yang disarankan

```
src/
  components/   ui/ (RoundButton, Divider) · sections/ (Hero, WorkList, Footer)
  motion/       tokens.ts · transition.ts · reveal.ts · magnetic.ts · marquee.ts
  content/      projects/*.mdx
  styles/       tokens.css
```

Setiap modul motion mengembalikan fungsi `destroy()`:

```ts
export function magnetic(el: HTMLElement, strength = 40) {
  if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)
    return () => {};
  const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power4.out' });
  const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power4.out' });
  const abort = new AbortController();
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    x(((e.clientX - r.left) / r.width - 0.5) * strength);
    y(((e.clientY - r.top) / r.height - 0.5) * strength);
  }, { signal: abort.signal });
  el.addEventListener('pointerleave', () => { x(0); y(0); }, { signal: abort.signal });
  return () => { abort.abort(); gsap.killTweensOf(el); gsap.set(el, { clearProps: 'transform' }); };
}
```

Cuplikan ini ilustrasi dan belum diuji. `getBoundingClientRect` ikut bergeser bersama tombol, jadi pada implementasi sebaiknya ukur elemen pembungkus.

## Panduan performa dan aksesibilitas untuk implementasi [R]

| Area | Aturan |
|---|---|
| 60 FPS | Animasikan hanya `transform`/`opacity`; satu loop rAF bersama; `will-change` hanya saat bergerak; jeda loop di luar viewport dan saat tab tersembunyi |
| Core Web Vitals | Target LCP ≤2.5s (terlihat, bukan di balik tirai), INP ≤200 ms, CLS ≤0.1 |
| Preloader | Maksimal ±1.5s, sekali per sesi, dilewati saat reduced motion |
| Gambar/video | AVIF/WebP + `srcset`, dimensi eksplisit; video H.264 MP4/WebM dengan `poster`, `preload="none"` |
| Lazy loading | `loading="lazy"` di bawah fold; jangan lazy untuk gambar LCP |
| JavaScript | Budget awal ≤120 KB gzip; impor plugin hanya di halaman yang butuh |
| Memory | `gsap.context()`/`gsap.matchMedia()` lalu `revert()`; `AbortController` untuk listener; `clearInterval` |
| Konflik animasi | Satu pemilik per properti per elemen; `overwrite:'auto'`; jangan campur CSS transition dan GSAP di `transform` yang sama |
| Reduced motion | Tanpa smooth scroll, parallax, marquee, magnetik; transisi jadi fade ≤200 ms |
| Keyboard | `<button>`/`<a>` asli, `:focus-visible` jelas, focus trap di menu, pindahkan fokus ke `<h1>` setelah transisi |
| Lintas browser | Uji Chrome, Firefox, Safari macOS, iOS Safari, Chrome Android; gunakan `svh`/`dvh` |
