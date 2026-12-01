---
paths:
  - 'apps/**'
  - 'packages/**'
  - 'eslint.config.js'
---

# Struktur dan lapis

```
packages/ui/src/            @siger/ui, diimpor sebagai '@siger/ui/<folder>/<berkas>'
  ui/        primitif bervarian (buttonVariants), ikon merek
  kit/       section, judul dua warna, reveal, page-hero, perspektif, rail, logo-wall, FAQ, CTA, form/
  hooks/     in-view, reduced-motion, scroll-y
  lib/       utils, lazy-page, smooth-scroll, scroll-direction
  config/    capture (mode rekam diam)
  i18n/      prefs: tema dan bahasa, useT
packages/tailwind-config/   tokens.css (nilai), theme.css (@theme inline, lapis dasar, utilitas)

apps/web/src/
  app/       main.tsx dan providers.tsx, satu-satunya tempat semuanya bertemu
  routes/    perakit tabel rute, RootLayout (judul tab), 404, galat
  services/  data situs per entitas: company, programs, destinations, scholarships, testimonials
  features/  satu folder per halaman: home, about, services, destinations, contact
    <modul>/routes.tsx, index.ts, pages/, components/, copy.ts, schemas.ts
  shared/
    kit/     komposit milik situs yang dipakai dua halaman (stat-row, destination-card, testimonial-grid)
    layout/  site-shell, navbar, mobile-menu, footer, logo
    config/  site.ts (kontak, navigasi, logo), route-meta.ts
    i18n/    ui.ts, teks rangka situs
    styles/  globals.css: impor tailwind, tema bersama, dan @source ke packages/ui
apps/web/public/images/     brand/, photos/, destinations/
```

## Arah impor

```
@siger/ui  ←  shared  ←  services  ←  features  ←  routes / app
features/X  ✕  features/Y
@siger/ui   ✕  apa pun di apps/
```

Ditegakkan eslint-plugin-boundaries di `eslint.config.js` root. `@siger/ui` tidak tahu situs mana yang
memakainya: tanpa copy, tanpa nomor kontak, tanpa rute. Yang dipakai dua halaman pindah ke
`apps/web/src/shared/kit` dan menerima datanya lewat prop, sebab `shared` tidak boleh mengimpor
`services`.

## Penamaan

Berkas dan folder kebab-case, komponen PascalCase, hook useCamelCase. Halaman hanya masuk lewat
`lazyPage(() => import('./index'), 'NamaHalaman')` supaya tiap halaman jadi chunk sendiri.

## Aset

Foto tinggal di `apps/web/public/images/` sebagai webp lebar 1600, dirujuk dengan path absolut.
Nama berkas menyebut isi fotonya, bukan tempat ia dipakai. Satu foto tidak dipakai dua kali di satu
halaman.
