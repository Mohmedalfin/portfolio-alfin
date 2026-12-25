# Arsitektur Frontend

## Dependency

Versi diperiksa di registry npm pada 25 Desember 2026.

| Paket | Versi | Jenis | Alasan |
|---|---|---|---|
| `react`, `react-dom` | 19.3 | runtime | Ditentukan brief |
| `react-router` | 8.5 | runtime | Routing, loader data, route lazy |
| `gsap` | 3.15 | runtime | Timeline, ScrollTrigger. Lisensi standar gratis, bukan MIT |
| `@gsap/react` | 2.1 | runtime | `useGSAP` untuk animasi scroll (dipasang di Phase 03) |
| `lenis` | 1.3 | runtime | Smooth scroll di atas scroll native (MIT) |
| `vite`, `@vitejs/plugin-react` | 8.4 / 6.4 | dev | Ditentukan brief |
| `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `globals` | 10 / 10 / 7 / 17 | dev | Pemeriksaan error |

Node **≥22.22** (syarat `react-router` 8), dicatat di `.nvmrc` dan `engines`.

### Tidak dipakai

| Kandidat | Alasan |
|---|---|
| Tailwind, UI component framework, CSS-in-JS | Brief meminta CSS |
| Motion / Framer Motion | Fungsinya sama dengan GSAP |
| Locomotive Scroll | Fungsinya sama dengan Lenis; versi 4 di referensi merusak keyboard |
| Barba.js | Sudah ditangani React Router |
| SplitText | Reveal per kata cukup dirender React, tanpa mengubah DOM |
| State, form, lazyload, cookie, helmet library | Cukup React, atribut native, `sessionStorage`, `<title>` bawaan React 19 |

### Ukuran bundle

Build percobaan (Vite 8, satu chunk, tanpa kode aplikasi):

| Isi | gzip |
|---|---|
| React + ReactDOM | 68.3 KB |
| + React Router (data router) | 98.7 KB |
| + GSAP + `useGSAP` | 126.7 KB |
| + ScrollTrigger | 143.8 KB |
| + Lenis | 150.3 KB |

Karena itu anggaran JavaScript awal **≤180 KB gzip**, dan tiap chunk route ≤30 KB. Target lama 120 KB tidak realistis untuk stack ini.

## Struktur folder

Dibuat bertahap; folder kosong tidak dibuat.

```
personal-portfolio/
├── docs/{research,prd,progress}/
├── public/                 favicon, robots.txt
├── src/
│   ├── assets/{images,icons,fonts}/
│   ├── components/
│   │   ├── ui/             primitif: RoundButton, PillButton, Divider, SectionLabel
│   │   ├── common/         Footer, ContactCta, ProjectList, ResponsiveImage, LocalTime
│   │   ├── navigation/     Header, MenuToggle, MenuOverlay
│   │   └── motion/         Preloader, Curtain, TransitionLink, Magnetic, Marquee, WordReveal
│   ├── layouts/RootLayout.jsx
│   ├── pages/{Home,Work,ProjectDetail,About,Contact,NotFound}/
│   ├── sections/           section milik halaman, mis. home/Hero
│   ├── hooks/
│   ├── animations/         registrasi plugin dan preset timeline
│   ├── config/             routes.js, motion.js, breakpoints.js
│   ├── data/               mock, hanya objek biasa
│   ├── services/           content.js, satu-satunya pintu ke data
│   ├── styles/             tokens.css, reset.css, base.css
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

`videos/` belum dibuat karena belum ada video.

## Lapisan data

```
data/*.js  →  services/content.js  →  loader route  →  halaman  →  section (props)
```

- Komponen **tidak boleh** mengimpor dari `data/`. Ditegakkan dengan aturan ESLint `no-restricted-imports`.
- Semua fungsi service `async` dan mengembalikan data yang bisa di-JSON-kan.
- Saat backend ada, hanya `services/content.js` yang berubah, selama bentuk datanya sama.
- Proyek tidak ditemukan: loader melempar respons 404.

| Fungsi | Hasil |
|---|---|
| `getSite()` | `{ profile, navigation, socials, copy }` |
| `getProjects()` | daftar ringkas, terurut |
| `getFeaturedProjects()` | yang `featured` |
| `getProject(slug)` | detail lengkap, atau `null` |
| `getNextProject(slug)` | proyek berikutnya, memutar |
| `getAbout()` | `{ summary, story, education, experience, skills, services, photos }` |

### Bentuk data

```js
Image      = { src, alt, width, height, caption? }
Profile    = { name, role, headline, intro, location, timezone, availability,
               email, portrait: Image, preloaderWords: string[] }
Project    = { slug, title, category, year, role, featured, order, summary, cover: Image,
               theme: { background },
               // hanya di detail
               overview, problem, responsibilities: string[], stack: string[],
               documentation: [{ title, body, image?, code? }], gallery: Image[],
               outcomes: [{ value, label }], links: { live, repo } }   // null = disembunyikan
Experience = { organization, role, start: 'YYYY-MM', end: 'YYYY-MM' | null, summary }
Education  = { institution, program, start, end, summary }
SkillGroup = { group, items: [{ name, projectSlugs: string[] }] }
Service    = { title, description }
```

## Routing

| Path | Halaman | Muat |
|---|---|---|
| `/` | Home | langsung |
| `/work` | Work (`?category=`) | lazy |
| `/work/:slug` | ProjectDetail | lazy |
| `/about` | About | lazy |
| `/contact` | Contact | lazy |
| `*` | NotFound | lazy |

Data router (`createBrowserRouter`). `basename` diambil dari `base` Vite supaya bisa di-deploy di subfolder.

## Koordinasi animasi

Referensi menunjukkan risiko konflik dan kebocoran ([05](../research/05-technical-analysis.md#masalah-yang-ditemukan)). Aturannya:

1. **Satu fase aplikasi**: `preloading → idle ↔ menu`, `idle → transitioning → idle`. Disimpan dalam satu context.
2. **Kunci scroll berpemilik**: preloader, menu, dan transisi mengunci dengan nama masing-masing; scroll dibuka bila tidak ada pemilik tersisa.
3. **Satu loop frame**: `gsap.ticker` menggerakkan Lenis, dan Lenis memanggil `ScrollTrigger.update`.
4. **Entrance menunggu tirai**: komponen memulai reveal hanya saat fase `idle`.
5. **Cleanup wajib**: tween dan trigger dimatikan atau di-`revert` (`useGSAP` untuk animasi scroll), listener dengan `AbortController`, timer dibersihkan. Harus aman di React StrictMode.
6. **Satu pemilik per properti**: jangan memakai CSS transition dan GSAP pada `transform` elemen yang sama.
7. **Konten tetap terlihat bila animasi mati**: keadaan awal tersembunyi diset oleh JavaScript, bukan CSS.
8. **Gerak pointer tanpa re-render**: `gsap.quickTo`, bukan React state.

Urutan transisi halaman:

```
klik TransitionLink → kunci scroll → tirai menutup, chunk halaman dimuat paralel
→ navigate → scroll ke atas (ScrollRestoration) → ScrollTrigger.refresh
→ tirai membuka bersama entrance → buka kunci → fokus ke <h1>
```

Klik dengan Ctrl/Cmd/tengah dibiarkan normal. Klik selama transisi diabaikan. Tombol back/forward berganti tanpa tirai; bila ditekan selagi tirai menutup, pilihan pengunjung yang dipakai.

Pemilik: `components/motion/MotionProvider.jsx` (fase, preloader, transisi, menu), `PageCurtain.jsx` (tampilan tirai), `hooks/useScrollManager.js` (Lenis dan kunci scroll), `hooks/useEntrance.js` (`[data-enter]`). Reveal dan efek scroll: `FadeIn`, `WordReveal`, `Scrub`, `Marquee`.

Route menentukan tampilan layout lewat `handle`: `overlayHeader` (header terang di atas hero) dan `footer` (`true` = lengkap, `'bar'` = hanya baris penutup).

### Urutan lapisan

konten < preview proyek < cursor < overlay menu < tombol menu < tirai/preloader

## Styling

- CSS global hanya di `styles/`: token, reset, dasar.
- Sisanya CSS Modules di samping komponen (bawaan Vite).
- Nilai gerak dipakai JavaScript ditulis di `config/motion.js`; yang dipakai CSS di `tokens.css`. Tiap nilai didefinisikan di satu tempat saja.
- Breakpoint: `<640` mobile, `640–1023` tablet, `≥1024` desktop. Efek hover bergantung pada jenis pointer, bukan lebar.

## Konvensi

| Jenis | Nama |
|---|---|
| Komponen dan stylesheet | `ProjectList.jsx`, `ProjectList.module.css` |
| Hook | `useMediaQuery.js` |
| Data, util, config | `camelCase.js` |
| Kode dan komentar | Inggris |
| Commit | conventional commits |
