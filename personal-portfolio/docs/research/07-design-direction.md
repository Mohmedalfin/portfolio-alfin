# 07 — Arah Desain Portofolio Anda

> **Catatan Phase 00:** sebagian rekomendasi di dokumen ini sudah digantikan oleh brief frontend. Acuan yang berlaku: [PRD induk](../prd/00-master.md#arah-desain).

Seluruh isi dokumen ini adalah **rekomendasi [R]**, kecuali bagian kondisi saat ini.

## Kondisi portofolio sekarang

Dari `index.html`, `src/`, dan `package.json` di repo ini:

- Satu halaman statis dengan Tailwind 3, mode gelap, dan efek ketik (`typed.js` dari unpkg).
- Positioning: mahasiswa Sistem Informasi, fokus backend (Laravel, Node.js).
- Konten tersedia: profil singkat, 1 pengalaman organisasi, 4 proyek, daftar skill, kontak.
- Gaya sekarang memakai pola yang ingin Anda hindari: card membulat, `backdrop-blur`, bayangan besar, pill.

Perlu dibereskan apa pun arah desainnya:

| Temuan | Lokasi |
|---|---|
| Footer masih berisi "Kost Pak Gemin" dan alamat contoh | `index.html:605-608` |
| Tautan YouTube palsu (`UC1234567890`) berlabel GitHub/WhatsApp/Instagram | `index.html:660`, `679`, `698` |
| `id=" home"` diawali spasi, anchor Beranda tidak tepat sasaran | `index.html:94` |
| Banyak `href=""` (CTA, footer, ikon skill) | `index.html:117`, `505-675` |
| Form tanpa `action` | `index.html:562` |
| Bahasa campur Indonesia/Inggris | seluruh halaman |
| Nomor telepon terpampang di repo dan situs publik | `index.html:260` |

## Adaptasi vs jangan ditiru

| Adaptasi (prinsip) | Jangan ditiru (identitas pemilik) | Ganti dengan |
|---|---|---|
| Skala tipografi ekstrem | Nama raksasa berjalan di atas foto potret | Judul statis besar dengan reveal baris |
| Tirai pembuka dan transisi | Sapaan multibahasa + tepi lengkung | Tirai bersudut lurus/bertahap + label rute |
| Daftar proyek + preview | Lencana bulat biru "View" | Preview menempel pada kolom tetap |
| Satu aksen, garis 1 px | Biru `#455CE9`, font Neue Montreal | Palet dan font sendiri |
| CTA jelas di akhir halaman | "Let's work together" + lengkung | Kalimat dan komposisi sendiri |
| Tombol magnetik (hemat) | Lencana lokasi kapsul + globe | Baris status berbasis teks |
| Sentuhan personal (jam lokal) | Susunan footer identik | Jam WIB dalam baris status |

Jangan menyalin foto, logo, teks, aset, atau kode sumbernya (kode situs itu tidak berlisensi terbuka).

## Konsep: "Editorial × Sistem"

Referensi dibangun di sekitar **orang dan visual**. Kekuatan Anda berbeda: **sistem di balik layar**. Proyek backend sering tidak punya tampilan yang memukau, jadi meniru galeri visual akan terasa kosong.

Arahnya: majalah arsitektur untuk perangkat lunak. Tipografi editorial besar, grid tegas, metadata bergaya monospace, dan **diagram sebagai gambar utama**.

Motif pembeda: **persegi dan garis ortogonal** (seperti diagram alur), berlawanan dengan lingkaran di referensi.

### Tiga pilihan arah

| Arah | Karakter | Risiko |
|---|---|---|
| **A. Editorial × Sistem** (disarankan) | Kertas hangat, tinta, aksen vermilion, mono untuk data | Diagram harus dibuat rapi |
| B. Monokrom gelap teknis | Hitam, putih, aksen hijau | Mudah jatuh ke klise "terminal hacker" |
| C. Swiss terang | Putih, hitam, aksen kobalt | Terlalu dekat dengan referensi |

## Token usulan (arah A)

```css
:root {
  --paper: #f3f1ec;
  --ink: #121311;
  --muted: #5e605a;        /* 5.64:1 di paper */
  --muted-on-ink: #a3a59e; /* 7.48:1 di ink */
  --accent: #b8431a;       /* 4.82:1 di paper; putih di atasnya 5.45:1 */
  --accent-on-ink: #ff8a5c;/* 8.02:1 di ink */
  --rule: rgb(18 19 17 / .18);

  --fs-display: clamp(3.25rem, 9vw, 9rem);
  --fs-h1: clamp(2.5rem, 6vw, 5.5rem);
  --fs-h2: clamp(1.75rem, 3vw, 2.75rem);
  --fs-body: clamp(1rem, .95rem + .25vw, 1.1875rem);
  --fs-meta: .8125rem;

  --space-section: clamp(5rem, 16vh, 11rem);
  --space-gutter: clamp(1.25rem, 6vw, 7rem);
  --radius: 0;

  --ease-move: cubic-bezier(.76, 0, .24, 1);
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --dur-fast: .25s; --dur-base: .5s; --dur-slow: .8s;
}
```

Grid: 12 kolom desktop, 6 tablet, 4 mobile.

### Font

| Peran | Usulan | Catatan |
|---|---|---|
| Display + body | Instrument Sans atau Inter Tight | SIL OFL: aman disimpan di repo publik |
| Metadata | IBM Plex Mono atau JetBrains Mono | SIL OFL |
| Opsi lain | Switzer / General Sans (Fontshare) | Gratis komersial, tetapi bukan open source; periksa aturan redistribusi sebelum commit |

Neue Montreal **tidak disarankan**: pemakaian komersial perlu lisensi berbayar, dan identik dengan referensi.

## Struktur halaman usulan

```
/                Hero → Proyek pilihan → Cara saya bekerja → Pengalaman → Kontak
/work            Indeks proyek (tabel: nama, peran, stack, tahun)
/work/[slug]     Studi kasus
/about           Cerita, pengalaman, skill, CV
/contact         Email + form ringkas (3 field)
```

**Hero:** nama dan peran dalam tipografi besar rata kiri; satu kalimat nilai; baris status mono (lokasi umum · WIB · status tersedia). Foto opsional dan kecil.

**Studi kasus backend** (pengganti mockup): ringkasan → masalah → peran → **diagram arsitektur** → skema data → contoh request/response → keputusan teknis → hasil → tautan repo/demo. Untuk proyek frontend (toko fashion muslim), pakai screenshot asli.

**Skill:** kelompok teks berdasarkan pemakaian ("dipakai di proyek X"), bukan deretan logo abu-abu.

**Form:** nama, email, pesan. Perlu layanan form (situs statis) dan tautan email sebagai cadangan.

## Motion language

| Momen | Perilaku | Durasi |
|---|---|---|
| Buka pertama | Tirai 3 bidang naik bertahap + baris `GET /  200 OK`; sekali per sesi, bisa dilewati | ≤1.2s |
| Transisi | Bidang lurus menyapu, label rute tujuan (`/work`) | ≤0.9s |
| Judul | Reveal per baris dengan mask | .8s, stagger 60 ms |
| Diagram | Garis tergambar saat masuk viewport, sekali | ≤1.2s |
| Daftar proyek | Baris terisi warna dari bawah; preview berganti di kolom tetap | .25–.5s |
| CTA utama | Magnetik ≤16 px | |
| Scroll | Lenis halus, parallax sangat ringan hanya pada media | |

Yang sengaja **tidak** diambil: marquee besar, cursor pengikut ganda, rotasi dekoratif, globe.

Catatan: baris `200 OK` adalah sentuhan identitas; bila terasa gimmick saat prototipe, buang.

## Responsif

| Lebar | Keputusan |
|---|---|
| ≥1024 | Daftar + preview |
| <1024 atau tanpa hover | Kartu dengan gambar/diagram selalu terlihat |
| <640 | Satu kolom, menu penuh, tanpa Lenis |

Kondisikan efek pada `(hover:hover) and (pointer:fine)`, bukan lebar layar saja.

## Konten yang perlu disiapkan

- [ ] Keputusan bahasa (Inggris, Indonesia, atau dwibahasa)
- [ ] 3–5 proyek dengan masalah, peran, hasil, tautan
- [ ] Diagram arsitektur/ERD per proyek backend
- [ ] Screenshot proyek (hapus data pribadi pengguna)
- [ ] CV (PDF) dan kontak yang memang ingin dipublikasikan
- [ ] Foto (opsional)
