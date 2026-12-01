# Siger Education

Situs konsultan studi luar negeri Siger Education, Bandar Lampung. Baca berkas ini dulu sebelum
membuka `domain/`.

## Apa aplikasinya

Situs publik yang menjawab tiga pertanyaan calon siswa dan orang tua: apa saja yang dibantu Siger,
ke negara dan kampus mana, dan bagaimana mulai berkonsultasi. Ia menggantikan halaman tunggal lama
(Next.js) dengan lima halaman dan jalur kontak yang lebih pendek.

Batas sistem: situs tidak menyimpan data pengunjung, tidak punya login, dan tidak menampilkan harga.
Biaya layanan dibicarakan langsung dengan konsultan.

## Daftar isi

| Berkas | Isinya | Status |
|---|---|---|
| `domain/profil-perusahaan.md` | Cerita, angka publik, nilai, dan testimoni | `digali` |
| `domain/layanan.md` | Enam layanan, alur pendampingan, dan FAQ | `digali` |
| `domain/destinasi-beasiswa.md` | Enam negara tujuan dan program beasiswa | `digali` |
| `domain/permintaan-kontak.md` | Saluran kontak dan form konsultasi | `digali` |

## Pola pikir

Yang mahal dibalik di situs ini adalah **klaim publik** kepada keluarga yang sedang memutuskan
pendidikan anaknya.

- **Angka keberhasilan yang tidak bisa dibuktikan**: jumlah siswa yang berangkat dan rating kepuasan
  dipakai orang tua untuk memilih konsultan.
- **Testimoni yang tidak nyata** atau memakai foto orang lain.
- **Nama dan logo lembaga tanpa izin**: beasiswa dan kampus yang ditulis seolah mitra resmi.
- **Kontak yang mati**: nomor atau email yang tidak dijawab membuat calon siswa pergi.

Makin mahal dibalik, makin wajib sumbernya disebut di Aturan.

## Segi fitur

| Segi | Artinya |
|---|---|
| Kepercayaan | Klaim bisa diperiksa: angka bersumber, testimoni nyata, nama lembaga tepat |
| Kejelasan | Pengunjung tahu layanan dan negara yang dibantu tanpa bertanya |
| Jalur kontak | Jarak dari membaca ke berkonsultasi makin pendek |
| Kesan | Rapi, berdimensi, dan khas Siger, bukan template |

## Peran

| Peran | Yang ia lakukan |
|---|---|
| Calon siswa | Membaca layanan dan negara, lalu meminta konsultasi |
| Orang tua | Memeriksa kredibilitas dan menghubungi tim |
| Konsultan | Menerima pesan WhatsApp dari situs |
| Pemilik konten | Memutuskan angka, testimoni, kontak, dan lembaga yang boleh tampil |

## Istilah

| Istilah | Di kode | Arti |
|---|---|---|
| Layanan | `programs` | Satu jenis pendampingan, misalnya bantuan visa |
| Destinasi | `destinations` | Negara atau kawasan tujuan studi |
| Beasiswa | `scholarships` | Program beasiswa yang persiapannya didampingi, bukan mitra resmi |
| Jenjang | `level` | S1, S2, S3, atau kursus bahasa |

## Konvensi data

Belum ada API. Data situs ditulis tangan di `../apps/web/src/services/<entitas>/data.ts` dan harus sama
bunyinya dengan berkas `domain/`. Angka ditulis gaya Indonesia (4,9 dan 1.000) di versi ID.

## Belum diputuskan

| Temuan | Usul |
|---|---|
| Media sosial resmi belum diketahui; situs lama memakai ikon tanpa tautan | Tidak ditampilkan sampai alamatnya dikirim |
| Alamat kantor lengkap belum ada, situs hanya menulis Bandar Lampung | Tambahkan saat pemilik mengirim alamat |
