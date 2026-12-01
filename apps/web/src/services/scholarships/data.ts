import { useT } from '@siger/ui/i18n/prefs'
import type { LogoItem } from '@siger/ui/kit/logo-wall'

/**
 * Program beasiswa yang persiapan berkasnya didampingi Siger, dari situs lama. Ini bukan daftar
 * mitra resmi, jadi logonya tidak dipakai sampai ada izin; namanya ditulis sebagai wordmark.
 */
const NAMES = [
  { name: 'LPDP', id: 'Indonesia', en: 'Indonesia' },
  { name: 'Kemendikbud', id: 'Indonesia', en: 'Indonesia' },
  { name: 'Kemenag', id: 'Indonesia', en: 'Indonesia' },
  { name: 'MEXT', id: 'Jepang', en: 'Japan' },
  { name: 'Fulbright', id: 'Amerika Serikat', en: 'United States' },
  { name: 'Australia Awards', id: 'Australia', en: 'Australia' },
  { name: 'GKS', id: 'Korea Selatan', en: 'South Korea' },
  { name: 'Monash', id: 'Australia', en: 'Australia' },
  { name: 'CIMB Niaga', id: 'Indonesia', en: 'Indonesia' },
] as const

const SCHOLARSHIPS = {
  id: NAMES.map((s): LogoItem => ({ name: s.name, note: s.id })),
  en: NAMES.map((s): LogoItem => ({ name: s.name, note: s.en })),
}

export function useScholarships(): LogoItem[] {
  return useT(SCHOLARSHIPS)
}
