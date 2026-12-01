# Instruksi AI, monorepo `Siger_Education`

Situs **Siger Education**: konsultan studi luar negeri dari Bandar Lampung, untuk pelajar dan orang
tua yang ingin kuliah ke luar negeri. Ekosistemnya sama dengan Arga Bumi CP (Vite + React 19 SPA,
TypeScript strict); bedanya, repo ini **monorepo npm workspaces**.

```
Siger_Education/
├── apps/web/                  situs publik (Vite). Struktur src sama dengan CP frontend
├── packages/ui/               @siger/ui: kit tampilan bersama, tanpa copy dan tanpa data situs
├── packages/tailwind-config/  @siger/tailwind-config: token warna, tema terang dan gelap
├── knowledge/                 fakta dan keputusan. SUMBER KEBENARAN untuk angka dan copy
├── scripts/                   cek warna dan cek prosa
└── eslint.config.js, .prettierrc   satu konfigurasi untuk seluruh workspace
```

## Di mana apa

| Dokumen                      | Isinya                                    | Kapan terbaca                    |
| ---------------------------- | ----------------------------------------- | -------------------------------- |
| `CLAUDE.md` (berkas ini)     | Aturan yang berlaku di setiap giliran     | Selalu                           |
| `.claude/rules/structure.md` | Workspace, lapis, arah impor, nama berkas | Saat menyentuh `apps`/`packages` |
| `.claude/rules/ui.md`        | Token, gaya visual, copy, responsif       | Saat menyentuh layar dan kit     |
| `.claude/rules/motion.md`    | Smooth scroll, reveal, perspektif 3D      | Saat menyentuh kit dan layout    |

## Menjalankan

Semua perintah dari root monorepo.

```bash
npm install
npm run dev        # http://127.0.0.1:5181
npm run gates      # typecheck, lint, cek warna, cek prosa, format, build
docker build -f apps/web/Dockerfile .   # image nginx, listen 8080, GET /health
```

Tidak ada backend dan tidak ada mock. Data situs ditulis tangan di
`apps/web/src/services/<entitas>/data.ts`, bunyinya mengikuti `knowledge/domain/*.md`. Form kontak
tidak menyimpan apa pun: ia merakit pesan lalu membukanya di WhatsApp pengunjung.

## Bahasa

Identifier Inggris. Komentar Bahasa Indonesia, satu kalimat, menerangkan kenapa. Copy dua bahasa
(ID bawaan, EN) lewat `useT`; tiap `copy.ts` mengekspor `useCopy()` berbentuk sama untuk keduanya.

**Tanpa em dash, tanpa titik tengah, tanpa bullet bulat.** Ditegakkan `scripts/check-prose.mjs`.
URL memakai kata Indonesia (`/tentang-kami`, `/layanan`, `/destinasi`, `/kontak`) dan diperlakukan
sebagai kontrak.

## Verifikasi

**Tidak ada test otomatis.** Lapisnya: `npm run typecheck`, `npm run lint` (arah impor, a11y, warna
mentah, karakter terlarang), `npm run format:check`, `npm run build`, lalu pemilik membuka layarnya
di lebar 1440 dan 390, tema terang dan gelap, nol error di console. Tambahkan `?capture` di alamat
untuk melihat halaman diam tanpa animasi.

## Sudah dipatok, jangan ditanya ulang

Monorepo npm workspaces (`apps/*`, `packages/*`). Vite + React 19 + React Compiler + TypeScript
strict. Tailwind v4 CSS-first, token di `packages/tailwind-config/tokens.css`. Base UI untuk dialog,
accordion, dan select. react-router-dom v7, rute ditulis tangan per fitur. Lenis untuk smooth scroll
dan Motion (`motion/react`) untuk seluruh animasi. RHF + zod v4 untuk form. Plus Jakarta Sans
self-hosted. Warna dari logo: oranye `#F15A29` dan indigo tua `#1F1458`. Tema terang bawaan, gelap
lewat tombol (`siger-theme`). Bahasa ID dan EN (`siger-lang`). Deploy: nginx unprivileged, 8080.
