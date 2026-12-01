/**
 * Identitas dan saluran kontak, dari situs lama. Nomor dan email masih menunggu konfirmasi pemilik;
 * lihat `knowledge/domain/permintaan-kontak.md`, bagian Belum diputuskan.
 */
export const SITE = {
  name: 'Siger Education',
  legalName: 'Siger Education',
  email: 'info@sigereducation.com',
  phoneDisplay: '+62 812-3456-7890',
  phoneE164: '6281234567890',
  city: 'Bandar Lampung, Indonesia',
} as const

export const NAV = [
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/destinasi', label: 'Destinasi' },
  { to: '/kontak', label: 'Kontak' },
] as const

export const CONTACT_PATH = '/kontak'

/** Tautan WhatsApp dengan pesan pembuka, dibuka di tab baru oleh pemanggil. */
export function whatsappUrl(
  message = 'Halo Siger Education, saya ingin konsultasi soal kuliah di luar negeri.',
): string {
  return `https://wa.me/${SITE.phoneE164}?text=${encodeURIComponent(message)}`
}

export const MEDIA = {
  logo: '/images/brand/logo-mark.png',
  logoWhite: '/images/brand/logo-mark-white.png',
} as const
