import { useT } from '@siger/ui/i18n/prefs'

/**
 * Angka dan teks perusahaan dari situs lama. Angka publik masih menunggu sumber dari pemilik;
 * lihat `knowledge/domain/profil-perusahaan.md`.
 */
export type Stat = { value: number; suffix: string; fractionDigits?: number; label: string }

export type CompanyValue = { name: string; text: string }

export type Step = { title: string; body: string }

const ID = {
  STORY: [
    'Siger Education lahir dari visi untuk membuka akses pendidikan berkualitas bagi putra dan putri daerah, khususnya di Lampung. Kami percaya setiap pelajar punya potensi besar yang bisa tumbuh lewat pendidikan yang tepat.',
    'Dengan jaringan kampus mitra yang luas dan konsultan berpengalaman, kami mendampingi di setiap tahap, mulai dari merencanakan studi sampai hari keberangkatan.',
  ],
  STATS: [
    { value: 500, suffix: '+', label: 'Siswa berhasil kuliah di kampus top dunia' },
    { value: 600, suffix: '+', label: 'Universitas tujuan pendaftaran' },
    { value: 4.9, suffix: '/5', fractionDigits: 1, label: 'Kepuasan siswa' },
  ] as Stat[],
  VALUES: [
    { name: 'Integritas tinggi', text: 'Saran yang jujur sesuai kemampuan dan tujuan siswa.' },
    { name: 'Proses cepat', text: 'Dokumen dan tenggat dipantau supaya tidak ada yang terlewat.' },
    { name: 'Mentor ahli', text: 'Konsultan dan pengajar yang paham kampus dan ujian tujuan.' },
    { name: 'Terakreditasi', text: 'Bekerja dengan kampus dan lembaga resmi di negara tujuan.' },
  ] as CompanyValue[],
  /** Alur pendampingan dari perencanaan sampai keberangkatan. */
  PROCESS: [
    {
      title: 'Konsultasi awal',
      body: 'Kenali minat, nilai, anggaran, dan negara yang paling cocok.',
    },
    {
      title: 'Rencana studi',
      body: 'Daftar pendek kampus, linimasa pendaftaran, dan target skor bahasa.',
    },
    {
      title: 'Berkas dan pendaftaran',
      body: 'Esai, rekomendasi, dan berkas beasiswa disusun lalu dikirim.',
    },
    {
      title: 'Visa dan berangkat',
      body: 'Dokumen visa, latihan wawancara, dan persiapan sebelum terbang.',
    },
  ] as Step[],
}

type Company = typeof ID

const EN: Company = {
  STORY: [
    'Siger Education was born from a vision to open access to quality education for young people from the regions, especially Lampung. We believe every student has great potential that grows with the right education.',
    'With a wide network of partner campuses and experienced consultants, we walk with you through every stage, from planning your studies to departure day.',
  ],
  STATS: [
    { value: 500, suffix: '+', label: 'Students now at top universities worldwide' },
    { value: 600, suffix: '+', label: 'Universities you can apply to' },
    { value: 4.9, suffix: '/5', fractionDigits: 1, label: 'Student satisfaction' },
  ],
  VALUES: [
    { name: 'High integrity', text: 'Honest advice that fits each student’s ability and goals.' },
    { name: 'Fast process', text: 'Documents and deadlines are tracked so nothing slips.' },
    {
      name: 'Expert mentors',
      text: 'Consultants and tutors who know the target campuses and tests.',
    },
    { name: 'Accredited', text: 'We work with official campuses and institutions abroad.' },
  ],
  PROCESS: [
    {
      title: 'First consultation',
      body: 'Map your interests, grades, budget, and best fit country.',
    },
    {
      title: 'Study plan',
      body: 'Campus shortlist, application timeline, and language score target.',
    },
    {
      title: 'Documents and applying',
      body: 'Essays, references, and scholarship files prepared and sent.',
    },
    {
      title: 'Visa and departure',
      body: 'Visa documents, interview practice, and pre departure prep.',
    },
  ],
}

/** Data perusahaan sesuai bahasa aktif. */
export function useCompany(): Company {
  return useT({ id: ID, en: EN })
}
