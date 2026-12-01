---
paths:
  - 'packages/ui/src/kit/**'
  - 'packages/ui/src/hooks/**'
  - 'apps/web/src/shared/layout/**'
  - 'apps/web/src/features/*/components/**'
---

# Gerak

Pola geraknya sama dengan Arga Bumi CP. Pustakanya **Motion** (`motion/react`); jangan menulis ulang
yang sudah ada di Motion. `MotionConfig reducedMotion="user"` di `app/providers.tsx` menghormati
gerak dikurangi.

| Token           | Kurva                         | Dipakai untuk                 |
| --------------- | ----------------------------- | ----------------------------- |
| `ease-rise`     | `cubic-bezier(0.2,0.7,0.2,1)` | Reveal masuk layar            |
| `ease-out-soft` | `cubic-bezier(0.23,1,0.32,1)` | Hover, navbar, kartu          |
| `ease-pop`      | `cubic-bezier(0.16,1,0.3,1)`  | Dialog dan tombol yang muncul |

- **Smooth scroll** satu Lenis untuk jendela (`@siger/ui/lib/smooth-scroll`), dimatikan saat dialog
  terbuka dan saat `prefers-reduced-motion`.
- **Reveal dua arah** (`Reveal`, `RevealTrigger`) dengan prop `effect`: `rise`, `blur` untuk
  deskripsi, `clip` untuk kartu bermedia, `left` dan `right` untuk daftar, `zoom` untuk kartu.
- **Judul per kata** (`RevealWords`), **angka berhitung** (`Counter`) setiap kali masuk layar.
- **Perspektif 3D** (`PerspectiveMedia`): sudut dan kedalaman dipetakan dari gulir lalu dihaluskan
  pegas; kursor menambah miring halus.
- **Hero** (`PageHero`): foto mekar dari kartu membulat, turun lebih pelan saat digulir.
- **Navbar** transparan di atas foto (`data-nav-media`), menjadi pil kaca setelah digulir,
  menyingkir saat menggulir turun. Deteksi diulang saat tinggi body berubah karena halaman lazy.
- **Transisi halaman** di `site-shell.tsx`: halaman lama memudar, gulir ke atas, halaman baru masuk.

Semua gerak berhenti pada `prefers-reduced-motion`.
