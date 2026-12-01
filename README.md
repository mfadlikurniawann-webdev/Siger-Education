# Siger Education

Situs konsultan studi luar negeri Siger Education, Bandar Lampung. Monorepo npm workspaces.

| Workspace                  | Isi                                               |
| -------------------------- | ------------------------------------------------- |
| `apps/web`                 | Situs publik, Vite + React 19 + TypeScript        |
| `packages/ui`              | `@siger/ui`, kit tampilan bersama                 |
| `packages/tailwind-config` | `@siger/tailwind-config`, token dan tema Tailwind |
| `knowledge/`               | Fakta dan keputusan konten (bukan workspace npm)  |

```bash
npm install
npm run dev     # http://127.0.0.1:5181
npm run gates   # typecheck, lint, format, build
```

Aturan kerja lengkap ada di `CLAUDE.md`.
