import { useT } from '@siger/ui/i18n/prefs'
import type { FaqItem } from '@siger/ui/kit/faq-list'

const ID = {
  HERO: {
    title: 'Semua yang Anda butuhkan\n*untuk kuliah di luar negeri*',
    description:
      'Enam layanan yang bisa diambil satu per satu atau sebagai satu paket pendampingan.',
    imageAlt: 'Mahasiswa berjalan di lorong perpustakaan di antara rak buku',
  },
  LIST: {
    lead: 'Layanan',
    muted: 'Siger Education',
    description:
      'Setiap layanan dipegang konsultan yang sama supaya Anda tidak bercerita dua kali.',
    includes: 'Yang Anda dapat',
    ask: 'Tanya layanan ini',
  },
  PROCESS: {
    lead: 'Cara kami',
    muted: 'mendampingi',
    description: 'Alur yang sama untuk setiap siswa, disesuaikan dengan kampus dan negara tujuan.',
  },
  FAQ: {
    lead: 'Pertanyaan',
    muted: 'yang sering muncul',
    description: 'Belum menemukan jawabannya? Tanyakan langsung lewat WhatsApp.',
    items: [
      {
        question: 'Apakah konsultasi pertama berbayar?',
        answer:
          'Tidak. Konsultasi pertama gratis untuk memetakan minat, nilai, dan negara tujuan Anda.',
      },
      {
        question: 'Negara mana saja yang bisa dibantu?',
        answer:
          'Australia, Inggris, Jepang, Amerika Serikat, Singapura, dan negara Eropa seperti Jerman, Prancis, dan Italia.',
      },
      {
        question: 'Apakah Siger membantu mendaftar beasiswa?',
        answer:
          'Ya. Kami membantu memilih skema beasiswa, meninjau esai, dan melatih wawancara, termasuk LPDP dan beasiswa negara tujuan.',
      },
      {
        question: 'Kapan sebaiknya mulai mempersiapkan?',
        answer:
          'Semakin awal semakin baik. Konsultan menyusun linimasa mundur dari tenggat pendaftaran kampus tujuan Anda.',
      },
    ] as FaqItem[],
  },
  CTA: {
    lead: 'Belum yakin',
    muted: 'mulai dari mana?',
    description: 'Ceritakan rencana Anda, konsultan kami bantu memilih layanan yang tepat.',
    imageAlt: 'Lima mahasiswa duduk berdampingan di taman kampus',
  },
}

type ServicesCopy = typeof ID

const EN: ServicesCopy = {
  HERO: {
    title: 'Everything you need\n*to study abroad*',
    description: 'Six services you can take one at a time or as one complete guidance package.',
    imageAlt: 'A student walking down a library aisle between bookshelves',
  },
  LIST: {
    lead: 'Siger Education',
    muted: 'services',
    description: 'The same consultant handles every service so you never tell your story twice.',
    includes: 'What you get',
    ask: 'Ask about this',
  },
  PROCESS: {
    lead: 'How we',
    muted: 'guide you',
    description: 'The same path for every student, tailored to the target campus and country.',
  },
  FAQ: {
    lead: 'Frequently',
    muted: 'asked questions',
    description: 'Did not find your answer? Ask us directly on WhatsApp.',
    items: [
      {
        question: 'Is the first consultation paid?',
        answer:
          'No. The first consultation is free and maps your interests, grades, and target country.',
      },
      {
        question: 'Which countries can you help with?',
        answer:
          'Australia, the United Kingdom, Japan, the United States, Singapore, and European countries such as Germany, France, and Italy.',
      },
      {
        question: 'Does Siger help with scholarship applications?',
        answer:
          'Yes. We help choose a scheme, review essays, and practice interviews, including LPDP and destination country scholarships.',
      },
      {
        question: 'When should I start preparing?',
        answer:
          'The earlier the better. Your consultant builds a timeline backwards from your target campus deadline.',
      },
    ],
  },
  CTA: {
    lead: 'Not sure',
    muted: 'where to start?',
    description: 'Tell us your plan and our consultant will help you pick the right service.',
    imageAlt: 'Five students sitting side by side in a campus garden',
  },
}

export function useCopy(): ServicesCopy {
  return useT({ id: ID, en: EN })
}
