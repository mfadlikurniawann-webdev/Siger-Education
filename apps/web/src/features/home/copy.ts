import { useT } from '@siger/ui/i18n/prefs'

const ID = {
  HERO: {
    badge: 'Konsultan Pendidikan Luar Negeri, Bandar Lampung',
    title: 'Siap kuliah\n*ke luar negeri?*',
    description:
      'Bimbingan intensif dari persiapan bahasa sampai diterima di universitas terbaik dunia. Kami bantu wujudkan rencana studi Anda.',
    imageAlt: 'Wisudawan melempar toga ke udara dengan latar gedung kota',
  },
  SCHOLARSHIP: {
    lead: 'Program beasiswa',
    muted: 'yang kami dampingi',
    description:
      'Mulai dari beasiswa pemerintah RI, negara tujuan, universitas, sampai swasta dan yayasan.',
  },
  ABOUT: {
    lead: 'Pintu gerbang Anda',
    muted: 'menuju kampus dunia',
    imageAlt: 'Sekelompok mahasiswa belajar bersama di meja perpustakaan',
    ratingLabel: 'Kepuasan siswa',
  },
  PROGRAMS: {
    lead: 'Solusi pendidikan',
    muted: 'yang lengkap',
    description: 'Pilih layanan yang paling sesuai dengan tahap persiapan studi Anda.',
    more: 'Detail',
  },
  DESTINATIONS: {
    lead: 'Pilih negara',
    muted: 'impian Anda',
    description: 'Kampus terkemuka di enam tujuan studi paling diminati pelajar Indonesia.',
  },
  PROCESS: {
    lead: 'Empat langkah',
    muted: 'sampai berangkat',
    description:
      'Satu konsultan mendampingi Anda dari pertemuan pertama sampai hari keberangkatan.',
  },
  TESTIMONIALS: {
    lead: 'Apa kata',
    muted: 'alumni kami',
    description: 'Cerita mereka yang sudah kuliah di luar negeri bersama Siger.',
  },
  CTA: {
    lead: 'Konsultasi pertama',
    muted: 'gratis',
    description: 'Ceritakan rencana studi Anda, tim kami membalas di hari kerja.',
    imageAlt: 'Buku catatan, laptop, dan kopi di meja belajar',
  },
}

type HomeCopy = typeof ID

const EN: HomeCopy = {
  HERO: {
    badge: 'Study Abroad Consultancy, Bandar Lampung',
    title: 'Ready to study\n*abroad?*',
    description:
      'Intensive guidance from language preparation to getting into the best universities in the world. We help you make your study plan happen.',
    imageAlt: 'Graduates throwing their caps into the air with a city skyline behind',
  },
  SCHOLARSHIP: {
    lead: 'Scholarship programs',
    muted: 'we guide you through',
    description:
      'From Indonesian government and host country awards to university merit and corporate schemes.',
  },
  ABOUT: {
    lead: 'Your gateway',
    muted: 'to world campuses',
    imageAlt: 'A group of students studying together at a library table',
    ratingLabel: 'Student satisfaction',
  },
  PROGRAMS: {
    lead: 'Complete',
    muted: 'education solutions',
    description: 'Choose the service that fits where you are in your study preparation.',
    more: 'Details',
  },
  DESTINATIONS: {
    lead: 'Choose your',
    muted: 'dream country',
    description: 'Leading campuses in the six study destinations Indonesian students want most.',
  },
  PROCESS: {
    lead: 'Four steps',
    muted: 'to departure',
    description: 'One consultant stays with you from the first meeting to departure day.',
  },
  TESTIMONIALS: {
    lead: 'What our',
    muted: 'alumni say',
    description: 'Stories from those already studying abroad with Siger.',
  },
  CTA: {
    lead: 'Your first consultation',
    muted: 'is free',
    description: 'Tell us your study plan and our team replies on working days.',
    imageAlt: 'Notebook, laptop, and coffee on a study desk',
  },
}

export function useCopy(): HomeCopy {
  return useT({ id: ID, en: EN })
}
