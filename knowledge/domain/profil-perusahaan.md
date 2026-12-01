# Profil Perusahaan

Cerita, angka publik, nilai, dan testimoni Siger Education. Bagian ini ada karena orang tua memilih
konsultan dari kredibilitasnya, dan angka di sini tampil di Beranda dan Tentang Kami.

## Skenario

Orang tua dari Metro membuka Tentang Kami, membaca cerita dan empat nilai, melihat angka 500+ siswa,
lalu menekan Konsultasi Gratis.

## Aturan

| ID | Aturan | Kenapa | Sejak | Ditolak dengan |
|---|---|---|:--:|---|
| BR-PROF-01 | Cerita perusahaan memakai dua paragraf dari situs lama, tanpa em dash. | Itu teks yang sudah disetujui sebelumnya. | 2026-12-01 | — |
| BR-PROF-02 | Angka publik: 500+ siswa berhasil kuliah di kampus top dunia, 600+ universitas tujuan pendaftaran, kepuasan siswa 4,9/5. | Dipindah dari situs lama; sumbernya belum ada (lihat Belum diputuskan). | 2026-12-01 | — |
| BR-PROF-03 | Empat nilai: Integritas tinggi, Proses cepat, Mentor ahli, Terakreditasi. Kalimat penjelasnya ditulis ulang tim web. | Situs lama hanya menampilkan judulnya. | 2026-12-01 | — |
| BR-PROF-04 | Testimoni tampil dengan inisial nama, bukan foto. | Situs lama memakai foto stok wajah orang lain untuk nama alumni. | 2026-12-01 | — |
| BR-PROF-05 | Alur pendampingan empat langkah: Konsultasi awal, Rencana studi, Berkas dan pendaftaran, Visa dan berangkat. | Menjabarkan kalimat "dari perencanaan studi hingga keberangkatan" di situs lama. | 2026-12-01 | — |

## Data

| Atribut | Wajib | Arti |
|---|:--:|---|
| cerita | ya | Dua paragraf |
| angka | ya | Nilai, akhiran (+ atau /5), label |
| nilai | ya | Nama dan satu kalimat |
| testimoni | tidak | Nama, kampus dan negara, kutipan |

## Relasi data

| Arah | Berkas | Data | Untuk |
|---|---|---|---|
| Diberikan | `layanan.md` | Alur empat langkah | Section alur di Layanan |

## Fitur

| Fitur | Dipakai | Segi | Yang membaik |
|---|---|---|---|
| Angka berhitung | Beranda, Tentang Kami | Kepercayaan | Klaim utama terbaca dalam satu pandang |

## Belum diputuskan

| Temuan | Usul |
|---|---|
| Angka 500+, 600+, dan 4,9/5 tidak punya sumber | Pemilik mengirim rekap siswa dan survei kepuasan, atau angkanya diturunkan |
| Nilai "Terakreditasi" tidak menyebut oleh lembaga apa | Sebut lembaga akreditasinya, atau ganti nilai ini |
| Ahmad Fauzi, Siti Aminah, dan Rizky Ramadhan belum dipastikan alumni nyata | Pemilik mengonfirmasi dan meminta izin tampil, atau testimoni diganti |

## Yang dicabut

| Dulu | Diganti dengan | Sejak |
|---|---|---|
| Foto stok wajah di testimoni | Inisial nama | 2026-12-01 |
