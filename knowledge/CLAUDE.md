# Repo knowledge Siger Education

Rancangan situs Siger Education: apa yang ditampilkan, fakta yang boleh diumumkan, dan kenapa.
`../apps/web` membacanya saat menulis data dan copy. Isinya hanya yang berlaku sekarang. Perubahan
fakta mendarat di sini lebih dulu, baru di kode.

Cara kerja dan bentuk tiap berkas ada di `.claude/skills/knowledge/SKILL.md`.

## Prefix aturan

| Berkas | Prefix |
|---|---|
| `domain/profil-perusahaan.md` | `BR-PROF` |
| `domain/layanan.md` | `BR-LYN` |
| `domain/destinasi-beasiswa.md` | `BR-DST` |
| `domain/permintaan-kontak.md` | `BR-KTK` |

## Sudah dipatok, jangan ditanya ulang

- Situs publik dua bahasa, Indonesia bawaan dan Inggris. Tanpa login dan tanpa akun pengunjung.
- Sasaran utama pelajar SMA dan lulusan yang ingin kuliah ke luar negeri, beserta orang tuanya.
- Monorepo: `apps/web` untuk situs, `packages/*` untuk kit dan tema bersama.
- Belum ada backend. Form konsultasi dikirim lewat WhatsApp pengunjung, tidak disimpan.
- Warna dari logo: oranye dan indigo tua. Tema terang bawaan, gelap lewat tombol.
- Isi awal dipindah dari situs lama apa adanya; klaim yang belum bersumber ditandai, bukan dihapus.
