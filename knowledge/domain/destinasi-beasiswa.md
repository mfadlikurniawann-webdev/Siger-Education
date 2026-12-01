# Destinasi dan Beasiswa

Negara tujuan studi beserta contoh kampusnya, dan program beasiswa yang persiapannya didampingi.

## Skenario

Lulusan S1 membuka Destinasi, memilih kartu Jepang, lalu form Kontak terbuka dengan Jepang sudah
tercentang di Negara tujuan.

## Aturan

| ID | Aturan | Kenapa | Sejak | Ditolak dengan |
|---|---|---|:--:|---|
| BR-DST-01 | Enam tujuan: Australia, Inggris, Jepang, Amerika Serikat, Singapura, Eropa (Jerman, Prancis, Italia). | Daftar dari situs lama. | 2026-12-01 | — |
| BR-DST-02 | Kampus yang disebut per negara adalah contoh, dan halaman menyatakannya. | Kampus itu bukan mitra resmi Siger. | 2026-12-01 | — |
| BR-DST-03 | Program beasiswa ditulis sebagai nama (wordmark), bukan logo: LPDP, Kemendikbud, Kemenag, MEXT, Fulbright, Australia Awards, GKS, Monash, CIMB Niaga. | Logo lembaga butuh izin; tautan logo di situs lama juga rusak. | 2026-12-01 | — |
| BR-DST-04 | Judul deret beasiswa memakai "yang kami dampingi", bukan "mitra" atau "yang kami dukung". | Siger membantu persiapan berkas, bukan penyelenggara beasiswa. | 2026-12-01 | — |
| BR-DST-05 | Foto destinasi adalah foto Unsplash yang disimpan lokal di `public/images/destinations`. | Situs lama memuat foto langsung dari Unsplash. | 2026-12-01 | — |

## Data

| Atribut | Wajib | Arti |
|---|:--:|---|
| id | ya | `australia`, `inggris`, `jepang`, `amerika-serikat`, `singapura`, `eropa` |
| nama | ya | Nama negara atau kawasan |
| catatan | ya | Satu kalimat alasan memilih |
| contoh kampus | ya | Tiga nama |

## Relasi data

| Arah | Berkas | Data | Untuk |
|---|---|---|---|
| Diberikan | `permintaan-kontak.md` | id negara | Isian awal form (`?negara=`) |

## Fitur

| Fitur | Dipakai | Segi | Yang membaik |
|---|---|---|---|
| Kartu negara ke form | Destinasi | Jalur kontak | Pesan pertama sudah menyebut negara tujuan |

## Belum diputuskan

| Temuan | Usul |
|---|---|
| "Monash" dan "CIMB Niaga" adalah beasiswa kampus dan bank, bukan pemerintah | Pemilik memastikan nama skema yang tepat |
| Catatan satu kalimat per negara ditulis tim web | Konsultan meninjau sebelum rilis |

## Yang dicabut

| Dulu | Diganti dengan | Sejak |
|---|---|---|
| Logo beasiswa dari tautan Wikimedia dan placeholder yang rusak | Wordmark nama program | 2026-12-01 |
