# Permintaan dan Kontak

Saluran kontak dan form konsultasi. Bagian ini ada karena semua ajakan di situs bermuara ke sini.
Belum ada backend, jadi situs tidak menyimpan pesan apa pun.

## Skenario

Siswa mengisi nama, email, nomor WhatsApp, memilih S2, Persiapan bahasa, dan Inggris, lalu menekan
Kirim lewat WhatsApp; WhatsApp terbuka dengan ringkasan isian.

```mermaid
flowchart TD
    A["Pengunjung mengisi form<br/>status: draf"]
    B{"Isian lolos validasi?"}
    C["Pesan dirakit dari isian"]
    Z(["WhatsApp pengunjung terbuka<br/>status: siap dikirim"])
    A --> B
    B -->|ya| C
    B -->|tidak| A
    C --> Z
```

### Bila tidak normal

| Kejadian | Yang terjadi | Aturan |
|---|---|---|
| Isian wajib kosong atau salah | Form menolak dan menyebut isian mana | `BR-KTK-02` |
| Pengunjung datang dari tombol layanan atau negara | Pilihan itu sudah tercentang | `BR-KTK-04` |

## Aturan

| ID | Aturan | Kenapa | Sejak | Ditolak dengan |
|---|---|---|:--:|---|
| BR-KTK-01 | Saluran: WhatsApp +62 812-3456-7890, email info@sigereducation.com, lokasi Bandar Lampung. | Dari situs lama; belum dikonfirmasi (lihat Belum diputuskan). | 2026-12-01 | — |
| BR-KTK-02 | Nama lengkap, email, dan nomor WhatsApp 9 sampai 15 angka wajib diisi. | Konsultan butuh dua jalur untuk membalas. | 2026-12-01 | — |
| BR-KTK-03 | Situs tidak menyimpan isian; pesan dikirim lewat WhatsApp milik pengunjung. | Belum ada backend dan kebijakan privasi. | 2026-12-01 | — |
| BR-KTK-04 | `?layanan=<id>` dan `?negara=<id>` di alamat Kontak mencentang pilihan itu. | Tombol di Layanan dan Destinasi membawa konteksnya. | 2026-12-01 | — |
| BR-KTK-05 | Tombol Konsultasi Gratis tampil di navbar desktop. | Konsultasi adalah ajakan utama konsultan pendidikan, berbeda dengan CP Arga. | 2026-12-01 | — |
| BR-KTK-06 | Janji balas hanya "di hari kerja". | Waktu respons yang lebih rinci belum ditetapkan. | 2026-12-01 | — |

## Data

| Atribut | Wajib | Arti |
|---|:--:|---|
| nama lengkap | ya | Nama pengirim |
| email | ya | Email balasan |
| nomor WhatsApp | ya | 9 sampai 15 angka |
| jenjang | tidak | S1, S2, S3, atau Kursus bahasa |
| layanan | tidak | Boleh lebih dari satu, id dari `layanan.md` |
| negara tujuan | tidak | Boleh lebih dari satu, id dari `destinasi-beasiswa.md` |
| pesan | tidak | Paling panjang 1.000 huruf |

### Status

| Keadaan | Artinya | Berpindah lewat |
|---|---|---|
| draf | Form sedang diisi | Pengunjung mengetik |
| siap dikirim | Pesan terbuka di WhatsApp | Tombol kirim setelah validasi lolos |

## Relasi data

| Arah | Berkas | Data | Untuk |
|---|---|---|---|
| Diambil | `layanan.md` | Daftar dan id layanan | Pilihan form |
| Diambil | `destinasi-beasiswa.md` | Daftar dan id negara | Pilihan form |

## Fitur

| Fitur | Dipakai | Segi | Yang membaik |
|---|---|---|---|
| Form yang dirakit jadi pesan | Kontak | Jalur kontak | Pesan pertama sudah memuat jenjang, layanan, dan negara |

### Endpoint

Tidak ada sampai backend dibuat; lihat `plan.md`.

## Belum diputuskan

| Temuan | Usul |
|---|---|
| Nomor +62 812-3456-7890 berpola contoh dan email belum dicek aktif | Pemilik mengirim nomor dan email resmi sebelum rilis |
| Rekap pesan masuk belum ada | Buka backend saat tim memintanya |

## Yang dicabut

| Dulu | Diganti dengan | Sejak |
|---|---|---|
| Form yang tidak mengirim apa pun (submit hanya mencegah reload) | Pesan dirakit dan dibuka di WhatsApp | 2026-12-01 |
