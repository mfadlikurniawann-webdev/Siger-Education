# Layanan

Enam layanan pendampingan, alurnya, dan pertanyaan yang sering muncul. Bagian ini ada karena
layanan adalah alasan utama pengunjung datang.

## Skenario

Siswa kelas 12 membuka Layanan, membaca Persiapan bahasa, lalu menekan Tanya layanan ini; form
Kontak terbuka dengan layanan itu sudah tercentang.

## Aturan

| ID | Aturan | Kenapa | Sejak | Ditolak dengan |
|---|---|---|:--:|---|
| BR-LYN-01 | Enam layanan, urutannya tetap: Konsultasi pendidikan, Pendaftaran universitas, Bantuan visa pelajar, Persiapan bahasa, Info dan pendampingan beasiswa, Bimbingan karir. | Daftar dari situs lama. | 2026-12-01 | — |
| BR-LYN-02 | Tiap layanan punya jangkar tetap: `konsultasi`, `pendaftaran`, `visa`, `bahasa`, `beasiswa`, `karir`. | Dipakai footer, kartu Beranda, dan isian awal form. | 2026-12-01 | — |
| BR-LYN-03 | Tiga butir "Yang Anda dapat" per layanan ditulis tim web dari ringkasan layanan. | Situs lama hanya punya satu kalimat per layanan. | 2026-12-01 | — |
| BR-LYN-04 | Situs tidak menampilkan harga layanan. | Biaya dibicarakan langsung dengan konsultan. | 2026-12-01 | — |
| BR-LYN-05 | FAQ hanya menjawab hal yang sudah tertulis di situs: konsultasi pertama gratis, negara tujuan, bantuan beasiswa, dan kapan mulai. | Jawaban di luar itu butuh keputusan pemilik. | 2026-12-01 | — |

## Data

| Atribut | Wajib | Arti |
|---|:--:|---|
| id | ya | Jangkar, lihat BR-LYN-02 |
| judul | ya | Nama layanan |
| ringkasan | ya | Satu kalimat |
| yang didapat | ya | Tiga butir |
| foto | ya | Satu foto per layanan dari `public/images/photos` |

## Relasi data

| Arah | Berkas | Data | Untuk |
|---|---|---|---|
| Diambil | `profil-perusahaan.md` | Alur empat langkah | Section Cara kami mendampingi |
| Diberikan | `permintaan-kontak.md` | id layanan | Isian awal form (`?layanan=`) |

## Fitur

| Fitur | Dipakai | Segi | Yang membaik |
|---|---|---|---|
| Tanya layanan ini | Layanan | Jalur kontak | Pesan pertama sudah menyebut layanan yang diminati |

## Belum diputuskan

| Temuan | Usul |
|---|---|
| Butir "Yang Anda dapat" belum dicek konsultan | Konsultan meninjau dan mengoreksi sebelum rilis |
| Situs lama menulis "Layanan Visa 100% Dibantu Hingga Selesai" | Tidak dipakai sampai pemilik memastikan janji itu |

## Yang dicabut

Tidak ada.
