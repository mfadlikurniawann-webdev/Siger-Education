import { useT } from '@siger/ui/i18n/prefs'
import type { LogoIconKey, LogoItem } from '@siger/ui/kit/logo-wall'

export type ScholarshipCategory = {
  id: 'government' | 'destination' | 'university' | 'corporate'
  icon: LogoIconKey
  label: string
  description: string
}

type ScholarshipEntry = {
  name: string
  id: string
  en: string
  categoryId: ScholarshipCategory['id']
  icon: LogoIconKey
}

const CATEGORY_LABELS: Record<
  ScholarshipCategory['id'],
  {
    id: { label: string; description: string }
    en: { label: string; description: string }
    icon: LogoIconKey
  }
> = {
  government: {
    icon: 'landmark',
    id: {
      label: 'Pemerintah RI',
      description: 'LPDP, Beasiswa Indonesia Maju, Kemendikbud, Kemenag',
    },
    en: {
      label: 'Indonesian Govt',
      description: 'LPDP, BIM, Kemendikbud, Ministry of Religious Affairs',
    },
  },
  destination: {
    icon: 'globe',
    id: {
      label: 'Negara Tujuan',
      description: 'MEXT, Fulbright, Australia Awards, Chevening, GKS, DAAD',
    },
    en: {
      label: 'Host Country',
      description: 'MEXT, Fulbright, Australia Awards, Chevening, GKS, DAAD',
    },
  },
  university: {
    icon: 'graduation',
    id: {
      label: 'Kampus Dunia',
      description: 'Beasiswa masuk dari universitas tujuan di berbagai negara',
    },
    en: {
      label: 'University Merit',
      description: 'Entrance and merit scholarships from top universities',
    },
  },
  corporate: {
    icon: 'briefcase',
    id: {
      label: 'Swasta & Yayasan',
      description: 'Beasiswa perbankan, korporasi, dan yayasan pendidikan',
    },
    en: {
      label: 'Private & Corporate',
      description: 'Banking, corporate, and foundation scholarship schemes',
    },
  },
}

/**
 * Program beasiswa yang persiapan berkasnya didampingi Siger, mencakup beasiswa pemerintah RI,
 * beasiswa negara tujuan, beasiswa kampus, dan beasiswa swasta.
 */
const ENTRIES: readonly ScholarshipEntry[] = [
  { name: 'LPDP', id: 'Indonesia', en: 'Indonesia', categoryId: 'government', icon: 'landmark' },
  {
    name: 'Kemendikbud',
    id: 'Indonesia',
    en: 'Indonesia',
    categoryId: 'government',
    icon: 'graduation',
  },
  { name: 'Kemenag BIB', id: 'Indonesia', en: 'Indonesia', categoryId: 'government', icon: 'book' },
  { name: 'MEXT', id: 'Jepang', en: 'Japan', categoryId: 'destination', icon: 'sun' },
  {
    name: 'Fulbright',
    id: 'Amerika Serikat',
    en: 'United States',
    categoryId: 'destination',
    icon: 'globe',
  },
  {
    name: 'Australia Awards',
    id: 'Australia',
    en: 'Australia',
    categoryId: 'destination',
    icon: 'star',
  },
  {
    name: 'Chevening',
    id: 'Inggris',
    en: 'United Kingdom',
    categoryId: 'destination',
    icon: 'crown',
  },
  {
    name: 'GKS',
    id: 'Korea Selatan',
    en: 'South Korea',
    categoryId: 'destination',
    icon: 'sparkles',
  },
  { name: 'DAAD', id: 'Jerman', en: 'Germany', categoryId: 'destination', icon: 'building' },
  {
    name: 'Erasmus+',
    id: 'Uni Eropa',
    en: 'European Union',
    categoryId: 'destination',
    icon: 'compass',
  },
  {
    name: 'Eiffel Excellence',
    id: 'Prancis',
    en: 'France',
    categoryId: 'destination',
    icon: 'feather',
  },
  { name: 'Monash', id: 'Australia', en: 'Australia', categoryId: 'university', icon: 'trophy' },
  {
    name: 'NUS & NTU ASEAN',
    id: 'Singapura',
    en: 'Singapore',
    categoryId: 'university',
    icon: 'award',
  },
  {
    name: 'CIMB Niaga',
    id: 'Indonesia',
    en: 'Indonesia',
    categoryId: 'corporate',
    icon: 'briefcase',
  },
]

const SCHOLARSHIPS = {
  id: ENTRIES.map((s): LogoItem => ({
    name: s.name,
    note: s.id,
    category: CATEGORY_LABELS[s.categoryId].id.label,
    icon: s.icon,
  })),
  en: ENTRIES.map((s): LogoItem => ({
    name: s.name,
    note: s.en,
    category: CATEGORY_LABELS[s.categoryId].en.label,
    icon: s.icon,
  })),
}

const CATEGORIES = {
  id: (Object.keys(CATEGORY_LABELS) as ScholarshipCategory['id'][]).map(
    (id): ScholarshipCategory => ({
      id,
      icon: CATEGORY_LABELS[id].icon,
      ...CATEGORY_LABELS[id].id,
    }),
  ),
  en: (Object.keys(CATEGORY_LABELS) as ScholarshipCategory['id'][]).map(
    (id): ScholarshipCategory => ({
      id,
      icon: CATEGORY_LABELS[id].icon,
      ...CATEGORY_LABELS[id].en,
    }),
  ),
}

export function useScholarships(): LogoItem[] {
  return useT(SCHOLARSHIPS)
}

export function useScholarshipCategories(): ScholarshipCategory[] {
  return useT(CATEGORIES)
}
