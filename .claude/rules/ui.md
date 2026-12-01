---
paths:
  - 'packages/**'
  - 'apps/web/src/shared/**'
  - 'apps/web/src/features/**'
---

# Tampilan

## Token

Warna hanya lewat token semantik (`bg-brand-fill`, `text-ink-secondary`, `border-line`). Kelas palet
mentah dan hex di kelas ditolak `scripts/check-colors.mjs`. Nilainya di
`packages/tailwind-config/tokens.css`, petanya di `@theme inline` pada `theme.css`; warna baru wajib
ada di keduanya.

Warna diambil dari logo: oranye `brand-mark` `#F15A29` untuk hiasan dan garis, `brand-fill`
`#CC4318` untuk isi padat bertulisan putih (lolos kontras AA), `brand` untuk teks aksen, dan indigo
tua `brand-strong` `#1F1458` untuk judul, footer, dan scrim foto. Bayangan bernada indigo
(`shadow-e1` sampai `e3`, `shadow-media`). Radius 12, 16, 24, 32.

## Gaya

- **Dua tema.** Terang bawaan, gelap lewat tombol. Komponen baru wajib dicek di keduanya.
- **Foto latar** memakai scrim `--scrim-rgb` (indigo, bukan hitam) dan lapis `.media-tint`.
- **Judul hero** menandai kata sorotan dengan `*...*` di copy; warnanya `on-media-accent`.
- **Tanpa titik.** Tidak ada bullet bulat atau titik progres. Daftar memakai nomor `01`, rail memakai
  penanda `01 / 06`.
- **Berdimensi.** Elevasi, kaca, dan perspektif 3D (`PerspectiveMedia`, `TiltCard`).
- **Tidak generik.** Rail geser, bento, linimasa bernomor, foto dengan panel kaca. Hindari pill
  eyebrow di atas tiap judul dan semua section rata tengah.
- **Ikon seperlunya**: navigasi, CTA, telepon, email, lokasi. Bukan hiasan judul kartu.
- **Logo lembaga lain** (beasiswa, kampus) ditulis sebagai wordmark sampai ada berkas resmi dan izin.

## Copy

- Judul section dua warna lewat `SectionTitle` (`lead` + `muted`) dengan satu kalimat deskripsi.
- Angka dan nama hanya dari `knowledge/`. Yang belum pasti ditandai di knowledge, bukan dikarang.

## Responsif

Dua lebar acuan: 1440 dan 390. Reflow, bukan menskala. Target sentuh minimal 44 px. Grid kartu di
desktop menjadi `Rail` di ponsel. Navbar menjadi menu layar penuh di bawah `lg`.
