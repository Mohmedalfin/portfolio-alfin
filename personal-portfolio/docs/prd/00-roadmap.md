# Master Roadmap

Phase dikerjakan **berurutan**, satu per satu, dan berhenti di akhir tiap phase.

| Phase | Modul | PRD | Hasil yang bisa dilihat |
|---|---|---|---|
| 00 | Planning | dokumen ini | PRD dan arsitektur |
| 01 | Foundation | [01](01-foundation.md) | Semua route bisa dibuka, token dan data siap |
| 02 | Navigation & motion | [02](02-navigation-motion.md) | Menu, preloader, transisi, scroll, magnetik |
| 03 | Homepage | [03](03-homepage.md) | Home lengkap |
| 04 | Work | [04](04-work.md) | Daftar, filter, preview |
| 05 | Project Detail | [05](05-project-detail.md) | Studi kasus dinamis |
| 06 | About | [06](06-about.md) | About lengkap |
| 07 | Contact | [07](07-contact.md) | Contact dan validasi form |
| 08 | Responsive & a11y | [08](08-responsive-accessibility.md) | Audit semua perangkat |
| 09 | Animation refinement | [09](09-animation-refinement.md) | Gerak diselaraskan |
| 10 | Audit & production | [10](10-audit-production.md) | Build siap deploy |

## Dependensi antarmodul

```mermaid
flowchart LR
  P00[00 Planning] --> P01[01 Foundation]
  P01 --> P02[02 Navigation & Motion]
  P02 --> P03[03 Homepage]
  P03 --> P04[04 Work]
  P04 --> P05[05 Project Detail]
  P03 --> P06[06 About]
  P03 --> P07[07 Contact]
  P05 --> P08[08 Responsive & A11y]
  P06 --> P08
  P07 --> P08
  P08 --> P09[09 Animation Refinement]
  P09 --> P10[10 Production]
```

Secara teknis 06 dan 07 hanya bergantung pada 03, tetapi tetap dikerjakan sesuai urutan.

## Kepemilikan komponen

Komponen dibuat sekali di phase pemiliknya, lalu dipakai ulang.

| Komponen | Dibuat | Dipakai lagi |
|---|---|---|
| `RootLayout`, `ResponsiveImage`, service konten | 01 | semua |
| `Header`, `MenuToggle`, `MenuOverlay`, `Preloader`, `Curtain`, `TransitionLink`, `Magnetic`, `RoundButton`, provider scroll | 02 | semua |
| `PillButton`, `SectionLabel` (garis pemisah cukup CSS, tanpa komponen) | 03 | 04–07 |
| `Marquee`, `WordReveal`, `FadeIn`, `Scrub` | 03 | 05, 06 |
| `ProjectList` dan kartu proyek (menggantikan `ProjectLinks`) | 03 | 04 |
| `Footer`, `ContactCta`, `LocalTime` | 03 | 04, 06, 07 (varian ringkas) |
| `ProjectPointer` (preview mengambang dan lencana cursor) | 04 | Home otomatis ikut mendapatnya |
| `LabelledSection` | 05 | 06 |
| `ProjectMeta`, `Gallery`, `NextProject` | 05 | – |
| `CurveEdge` (lengkung menuju blok gelap) | 05 (dipisah dari `Footer`) | Footer, Next project |
| `Timeline`, `formatMonth` | 06 | – |
| `CopyButton`, `validateContact`, `services/contact` | 07 | – |
| `FilterBar`, `ViewToggle`, `useSwapTransition`, `useStoredChoice` | 04 | – |
| `ProjectMeta`, `Gallery`, `NextProject` | 05 | – |
| `ContactForm` | 07 | – |

Akibat urutan ini: di akhir Phase 03 daftar proyek di Home belum punya preview mengambang. Fitur itu datang di Phase 04.

## Risiko teknis

| # | Risiko | Dampak | Mitigasi | Phase |
|---|---|---|---|---|
| R1 | ~~Foto potret belum ada~~ Selesai: foto diterima | – | – | – |
| R2 | Marquee menimpa pakaian terang/gelap | Teks tidak terbaca | `--hero-bg` dan warna teks disetel setelah foto ada | 03 |
| R3 | Lenis, ScrollTrigger, dan ganti route tidak sinkron | Posisi trigger salah | Satu ticker; `refresh` setelah konten dan font siap | 02 |
| R4 | StrictMode menjalankan effect dua kali | Animasi ganda | `useGSAP`, cleanup diuji | 02 |
| R5 | Transisi bertemu chunk lambat atau tombol back | Tirai macet | Batas waktu tunggu; back/forward tanpa tirai; `errorElement` | 02 |
| R6 | Preloader menunda konten | LCP buruk | ≤1.2s, sekali per sesi, konten dirender di bawahnya | 02 |
| R7 | SPA di hosting statis | Deep link 404 | Rewrite atau `404.html`, diputuskan bersama hosting | 10 |
| R8 | Render di sisi klien | Pratinjau tautan sosial tidak per halaman | Meta default statis; prerender hanya bila diminta | 10 |
| R9 | Bundle membesar | LCP, INP | Route lazy; ukur tiap phase | semua |
| R10 | Hanya Chromium tersedia di lingkungan kerja | Bug Safari/Firefox/iOS lolos | Fitur CSS yang luas didukung; **uji manual oleh pemilik** | 08 |
| R11 | Hasil terlalu mirip referensi | Kehilangan identitas | Tabel identitas di [PRD induk](00-master.md#identitas-agar-bukan-klon) diperiksa di 09 dan 10 | 09, 10 |
| R12 | Toolbar dinamis di browser mobile | Hero melompat | `svh`/`dvh` | 03, 08 |
| R13 | Foto 1284×1225, di bawah target 2000 px | Agak lunak di layar retina | Batasi tinggi tampil, atau pakai berkas asli yang lebih besar | 03 |
