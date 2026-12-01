import { useT } from '@siger/ui/i18n/prefs'

const ID = {
  HERO: {
    title: 'Mendampingi pelajar Lampung\n*menuju kampus dunia*',
    description:
      'Konsultan studi luar negeri dari Bandar Lampung yang menemani Anda dari rencana pertama sampai hari keberangkatan.',
    imageAlt: 'Peserta seminar mendengarkan presentasi di ruang kelas',
  },
  STORY: {
    lead: 'Berawal dari',
    muted: 'Lampung',
    imageAlt: 'Lima mahasiswa duduk berdampingan di taman kampus',
  },
  VALUES: {
    lead: 'Yang kami pegang',
    muted: 'di setiap pendampingan',
    description: 'Empat prinsip yang menentukan cara kami bekerja dengan setiap siswa.',
  },
  STATS: {
    lead: 'Hasil yang',
    muted: 'kami jaga',
    description: 'Angka yang terus kami tingkatkan bersama siswa dan orang tua.',
  },
  CTA: {
    lead: 'Mulai rencana studi',
    muted: 'bersama kami',
    description: 'Konsultasi pertama gratis, langsung dengan konsultan kami.',
    imageAlt: 'Mahasiswa berdiskusi dengan laptop di kafe',
  },
}

type AboutCopy = typeof ID

const EN: AboutCopy = {
  HERO: {
    title: 'Guiding Lampung students\n*to world campuses*',
    description:
      'A study abroad consultancy from Bandar Lampung that stays with you from the first plan to departure day.',
    imageAlt: 'Seminar participants listening to a presentation in a classroom',
  },
  STORY: {
    lead: 'It started in',
    muted: 'Lampung',
    imageAlt: 'Five students sitting side by side in a campus garden',
  },
  VALUES: {
    lead: 'What we hold to',
    muted: 'in every journey',
    description: 'Four principles that shape how we work with every student.',
  },
  STATS: {
    lead: 'Results',
    muted: 'we look after',
    description: 'Numbers we keep raising together with students and parents.',
  },
  CTA: {
    lead: 'Start your study plan',
    muted: 'with us',
    description: 'Your first consultation is free, directly with our consultants.',
    imageAlt: 'Students discussing over laptops in a cafe',
  },
}

export function useCopy(): AboutCopy {
  return useT({ id: ID, en: EN })
}
