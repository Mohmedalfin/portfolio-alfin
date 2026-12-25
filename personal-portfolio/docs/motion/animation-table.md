# Tabel animasi

Nilai GSAP dan Lenis ada di `src/config/motion.js`; nilai transisi CSS ada di `src/styles/tokens.css`. Ubah di sana, bukan di komponen. Path di bawah relatif terhadap `src/`.

## GSAP dan Lenis

| Animasi | Trigger | Durasi, easing, stagger | Pemilik | Cleanup | Reduced motion |
|---|---|---|---|---|---|
| Smooth scroll | Roda mouse | lerp 0,1 | `hooks/useScrollManager` | `destroy`, lepas dari ticker | Tidak dipasang; juga tidak pada layar sentuh |
| Preloader | Kunjungan pertama per sesi | 0,14 s per kata; naik 0,6 s `power4.inOut` | `PageCurtain` lewat `MotionProvider` | `timeline.kill`, abort listener | Dilewati |
| Transisi: tutup | Klik tautan internal | 0,3 s `power3.in`; nama 0,2 s, mulai 0,1 s sebelum tutup selesai; jeda 0,03 s | `PageCurtain` | `timeline.kill` | Fade 0,08 s |
| Transisi: buka | Halaman baru siap (+2 frame) | 0,4 s `power3.out` | `PageCurtain` | `timeline.kill` | Fade 0,08 s |
| Entrance | Tirai membuka | 1 s `expo.out`, stagger 0,06 s | `hooks/useEntrance` | `overwrite`, `clearProps` | Tidak ada |
| Kata naik | Masuk layar (`top 90%`) | 1 s `power3.out`, stagger 0,012 s | `WordReveal` | `useGSAP` revert | Tidak ada |
| Blok naik | Masuk layar (`top 95%`) | 1,4 s `expo.out` | `FadeIn` | `useGSAP` revert | Tidak ada |
| Parallax, panah, lengkung | Posisi scroll | Tanpa durasi, linear | `Scrub`, `CurveEdge` | `useGSAP` revert | Tidak ada |
| Marquee | Ticker GSAP; arah mengikuti scroll | 116 px/s; balik arah 0,6 s | `Marquee` | Lepas ticker, ScrollTrigger, observer | Diam |
| Magnetik | Pointer mouse | 0,6 s `power4.out`; kembali 0,9 s `elastic.out(1, 0.4)` | `Magnetic` | Abort listener, `killTweensOf` | Mati |
| Fill tombol bulat | Hover, fokus | 0,6 s `power2.inOut` | `ui/RoundButton` | `overwrite` | Tanpa durasi |
| Preview dan lencana | Pointer atau fokus di daftar proyek | gambar 0,55 s, lencana 0,3 s, muncul 0,4 s `power3.out`; ganti gambar 0,6 s `power2.inOut` | `ProjectPointer` | Matikan `quickTo` satu per satu, abort listener | Tidak dipasang; juga tidak pada layar sentuh |
| Ganti hasil | Filter, ganti tampilan | keluar 0,25 s `power1.in`; masuk 0,8 s `expo.out` | `hooks/useSwapTransition` | `kill` | Langsung ganti |

## CSS

| Animasi | Trigger | Durasi, easing, stagger | Pemilik |
|---|---|---|---|
| Panel menu | Buka/tutup menu | 0,8 s `--ease-menu`; lengkung 0,85 s; tautan stagger 30 ms | `navigation/MenuOverlay` |
| Tombol menu | Scroll melewati 0,3 tinggi layar | 0,5 s `--ease-pop`; garis 0,25 s | `navigation/MenuToggle` |
| Warna dan garis tepi | Hover, pilih | 0,5 s (input 0,25 s) `--ease-move` | tombol pil, filter, ganti tampilan, form |
| Geser judul dan redup baris | Hover atau fokus baris | 0,5 s `--ease-move` | `common/ProjectList` |
| Zoom gambar | Hover kartu | 0,8 s `--ease-out` (kartu), 0,5 s (proyek berikutnya) | `common/ProjectList`, `common/NextProject` |
| Titik penanda tautan | Hover, fokus | 0,25 s `--ease-move` | `navigation/Header`, `navigation/MenuOverlay` |

`styles/base.css` mematikan semua transisi CSS saat reduced motion.

## Properti yang dianimasikan

`transform`, `opacity`, dan `visibility`; ditambah `color`, `background-color`, dan `border-color` pada hover. Tidak ada properti layout.
