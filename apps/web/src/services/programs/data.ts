import { useT } from '@siger/ui/i18n/prefs'

/** Enam layanan Siger dari situs lama. `id` dipakai sebagai jangkar di halaman Layanan dan kunci form. */
export const PROGRAM_IDS = [
  'konsultasi',
  'pendaftaran',
  'visa',
  'bahasa',
  'beasiswa',
  'karir',
] as const

export type ProgramId = (typeof PROGRAM_IDS)[number]

export type Program = {
  id: ProgramId
  title: string
  summary: string
  /** Yang didapat siswa, ditampilkan sebagai daftar bernomor di halaman Layanan. */
  includes: string[]
  image: string
}

const IMAGES: Record<ProgramId, string> = {
  konsultasi: '/images/photos/students-laptops-cafe.webp',
  pendaftaran: '/images/photos/writing-notes.webp',
  visa: '/images/photos/study-desk-notes.webp',
  bahasa: '/images/photos/student-laptop-headphones.webp',
  beasiswa: '/images/photos/students-library-table.webp',
  karir: '/images/photos/seminar-room.webp',
}

type Text = Omit<Program, 'id' | 'image'>

const ID: Record<ProgramId, Text> = {
  konsultasi: {
    title: 'Konsultasi pendidikan',
    summary:
      'Panduan memilih program studi dan universitas yang tepat sesuai minat dan bakat Anda.',
    includes: ['Pemetaan minat dan nilai', 'Daftar pendek kampus', 'Rencana studi dan biaya'],
  },
  pendaftaran: {
    title: 'Pendaftaran universitas',
    summary: 'Bantuan menyusun dan mengirim berkas pendaftaran ke universitas ternama di dunia.',
    includes: ['Esai dan motivation letter', 'Rekomendasi dan transkrip', 'Pemantauan tenggat'],
  },
  visa: {
    title: 'Bantuan visa pelajar',
    summary: 'Pengurusan dokumen dan latihan wawancara visa supaya keberangkatan tidak tertunda.',
    includes: ['Daftar dokumen per negara', 'Pemeriksaan berkas', 'Simulasi wawancara'],
  },
  bahasa: {
    title: 'Persiapan bahasa',
    summary: 'Kelas intensif IELTS, TOEFL, dan bahasa asing lain untuk memenuhi syarat akademik.',
    includes: ['Tes penempatan', 'Kelas bersama mentor', 'Simulasi ujian'],
  },
  beasiswa: {
    title: 'Info dan pendampingan beasiswa',
    summary: 'Informasi beasiswa terbaru dan pendampingan menyiapkan berkas pendaftarannya.',
    includes: ['Pemilihan skema beasiswa', 'Review esai', 'Latihan wawancara'],
  },
  karir: {
    title: 'Bimbingan karir',
    summary:
      'Konsultasi jalur karir setelah lulus supaya pilihan studi sejalan dengan tujuan kerja.',
    includes: ['Pemetaan jalur karir', 'Pilihan jurusan yang relevan', 'Persiapan magang'],
  },
}

const EN: Record<ProgramId, Text> = {
  konsultasi: {
    title: 'Education consulting',
    summary: 'Guidance to choose the right major and university for your interests and strengths.',
    includes: ['Interest and grade mapping', 'Campus shortlist', 'Study and budget plan'],
  },
  pendaftaran: {
    title: 'University applications',
    summary: 'Help preparing and submitting applications to leading universities worldwide.',
    includes: ['Essays and motivation letter', 'References and transcripts', 'Deadline tracking'],
  },
  visa: {
    title: 'Student visa support',
    summary: 'Document handling and visa interview practice so your departure stays on time.',
    includes: ['Country document checklist', 'File review', 'Mock interview'],
  },
  bahasa: {
    title: 'Language preparation',
    summary: 'Intensive IELTS, TOEFL, and other language classes to meet academic requirements.',
    includes: ['Placement test', 'Classes with mentors', 'Practice exams'],
  },
  beasiswa: {
    title: 'Scholarship guidance',
    summary: 'Up to date scholarship information and support preparing your application.',
    includes: ['Choosing a scheme', 'Essay review', 'Interview practice'],
  },
  karir: {
    title: 'Career guidance',
    summary: 'Career path consulting so your study choice lines up with your work goals.',
    includes: ['Career path mapping', 'Relevant majors', 'Internship preparation'],
  },
}

function build(text: Record<ProgramId, Text>): Program[] {
  return PROGRAM_IDS.map((id) => ({ id, image: IMAGES[id], ...text[id] }))
}

const PROGRAMS = { id: build(ID), en: build(EN) }

/** Daftar layanan sesuai bahasa aktif, urutannya tetap. */
export function usePrograms(): Program[] {
  return useT(PROGRAMS)
}
