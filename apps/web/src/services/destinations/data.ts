import { useT } from '@siger/ui/i18n/prefs'

/** Enam negara tujuan dari situs lama beserta contoh kampusnya. */
export const DESTINATION_IDS = [
  'australia',
  'inggris',
  'jepang',
  'amerika-serikat',
  'singapura',
  'eropa',
] as const

export type DestinationId = (typeof DESTINATION_IDS)[number]

export type Destination = {
  id: DestinationId
  name: string
  /** Contoh kampus, bukan daftar mitra resmi. */
  campuses: string[]
  note: string
  image: string
  imageAlt: string
}

type Text = Omit<Destination, 'id' | 'image' | 'campuses'>

const BASE: Record<DestinationId, { image: string; campuses: string[] }> = {
  australia: {
    image: '/images/destinations/sydney-opera-house.webp',
    campuses: ['Monash', 'UNSW', 'University of Queensland'],
  },
  inggris: {
    image: '/images/destinations/london-thames.webp',
    campuses: ['Oxford', 'Cambridge', 'UCL'],
  },
  jepang: {
    image: '/images/destinations/kyoto-street.webp',
    campuses: ['University of Tokyo', 'Kyoto University', 'Osaka University'],
  },
  'amerika-serikat': {
    image: '/images/destinations/statue-of-liberty.webp',
    campuses: ['Harvard', 'MIT', 'Stanford'],
  },
  singapura: {
    image: '/images/destinations/singapore-marina-bay.webp',
    campuses: ['NUS', 'NTU', 'SMU'],
  },
  eropa: {
    image: '/images/destinations/rothenburg-old-town.webp',
    campuses: ['Jerman', 'Prancis', 'Italia'],
  },
}

const ID: Record<DestinationId, Text> = {
  australia: {
    name: 'Australia',
    note: 'Dekat dari Indonesia, banyak pilihan beasiswa.',
    imageAlt: 'Gedung Opera Sydney di tepi pelabuhan saat senja',
  },
  inggris: {
    name: 'Inggris',
    note: 'Master satu tahun di kampus tertua dunia.',
    imageAlt: 'Sungai Thames dan Tower Bridge di London dari udara',
  },
  jepang: {
    name: 'Jepang',
    note: 'Riset kuat dan beasiswa pemerintah MEXT.',
    imageAlt: 'Jalan tua di Kyoto dengan pagoda saat senja',
  },
  'amerika-serikat': {
    name: 'Amerika Serikat',
    note: 'Pilihan kampus dan jurusan paling luas.',
    imageAlt: 'Patung Liberty di bawah langit biru',
  },
  singapura: {
    name: 'Singapura',
    note: 'Kampus kelas dunia, dekat dan mudah dijangkau.',
    imageAlt: 'Marina Bay Sands dan teluk Singapura dari udara',
  },
  eropa: {
    name: 'Eropa',
    note: 'Biaya kuliah terjangkau di banyak negara.',
    imageAlt: 'Kota tua Rothenburg di Jerman dengan menara jam',
  },
}

const EN: Record<DestinationId, Text> = {
  australia: {
    name: 'Australia',
    note: 'Close to Indonesia, with many scholarships.',
    imageAlt: 'Sydney Opera House by the harbour at dusk',
  },
  inggris: {
    name: 'United Kingdom',
    note: 'One year masters at the oldest universities.',
    imageAlt: 'Aerial view of the Thames and Tower Bridge in London',
  },
  jepang: {
    name: 'Japan',
    note: 'Strong research and the MEXT government scholarship.',
    imageAlt: 'Old Kyoto street with a pagoda at dusk',
  },
  'amerika-serikat': {
    name: 'United States',
    note: 'The widest range of campuses and majors.',
    imageAlt: 'Statue of Liberty under a blue sky',
  },
  singapura: {
    name: 'Singapore',
    note: 'World class campuses, close and easy to reach.',
    imageAlt: 'Aerial view of Marina Bay Sands and the Singapore bay',
  },
  eropa: {
    name: 'Europe',
    note: 'Affordable tuition in many countries.',
    imageAlt: 'Rothenburg old town in Germany with its clock tower',
  },
}

const EUROPE_EN = ['Germany', 'France', 'Italy']

function build(text: Record<DestinationId, Text>, lang: 'id' | 'en'): Destination[] {
  return DESTINATION_IDS.map((id) => ({
    id,
    ...BASE[id],
    campuses: id === 'eropa' && lang === 'en' ? EUROPE_EN : BASE[id].campuses,
    ...text[id],
  }))
}

const DESTINATIONS = { id: build(ID, 'id'), en: build(EN, 'en') }

/** Daftar negara tujuan sesuai bahasa aktif. */
export function useDestinations(): Destination[] {
  return useT(DESTINATIONS)
}
