import { useT } from '@siger/ui/i18n/prefs'

const ID = {
  HERO: {
    title: 'Enam tujuan studi,\n*satu konsultan*',
    description:
      'Bandingkan negara, kampus, dan beasiswanya bersama konsultan yang paham syarat masing-masing.',
    imageAlt: 'Sungai Thames dan Tower Bridge di London dari udara',
  },
  LIST: {
    lead: 'Negara',
    muted: 'tujuan studi',
    description: 'Kampus yang disebut adalah contoh, pilihan Anda tidak terbatas pada daftar ini.',
    ask: 'Konsultasikan',
  },
  SCHOLARSHIP: {
    lead: 'Beasiswa',
    muted: 'yang bisa dikejar',
    description:
      'Kami bantu menyiapkan berkas untuk beasiswa pemerintah RI, negara tujuan, kampus, dan swasta.',
  },
  CTA: {
    lead: 'Masih menimbang',
    muted: 'negara tujuan?',
    description: 'Konsultan kami bantu membandingkan biaya, syarat, dan peluang beasiswanya.',
    imageAlt: 'Mahasiswa memakai headphone belajar dengan laptop',
  },
}

type DestinationsCopy = typeof ID

const EN: DestinationsCopy = {
  HERO: {
    title: 'Six study destinations,\n*one consultant*',
    description:
      'Compare countries, campuses, and scholarships with a consultant who knows each set of requirements.',
    imageAlt: 'Aerial view of the Thames and Tower Bridge in London',
  },
  LIST: {
    lead: 'Study',
    muted: 'destinations',
    description: 'The campuses listed are examples; your options are not limited to them.',
    ask: 'Ask a consultant',
  },
  SCHOLARSHIP: {
    lead: 'Scholarships',
    muted: 'worth pursuing',
    description:
      'We help prepare documents for government, host country, university merit, and corporate scholarships.',
  },
  CTA: {
    lead: 'Still weighing',
    muted: 'your destination?',
    description: 'Our consultants help compare costs, requirements, and scholarship chances.',
    imageAlt: 'A student with headphones studying on a laptop',
  },
}

export function useCopy(): DestinationsCopy {
  return useT({ id: ID, en: EN })
}
