import { useT } from '@siger/ui/i18n/prefs'

const ID = {
  nav: {
    '/': 'Beranda',
    '/tentang-kami': 'Tentang Kami',
    '/layanan': 'Layanan',
    '/destinasi': 'Destinasi',
    '/kontak': 'Kontak',
  } as Record<string, string>,
  mainNav: 'Navigasi utama',
  language: 'Bahasa',
  toDark: 'Aktifkan mode gelap',
  toLight: 'Aktifkan mode terang',
  openMenu: 'Buka menu',
  closeMenu: 'Tutup menu',
  menu: 'Menu',
  skip: 'Lompat ke isi',
  home: 'ke beranda',
  tagline:
    'Konsultan studi luar negeri dari Bandar Lampung. Kami mendampingi dari memilih kampus sampai berangkat.',
  footerExplore: 'Jelajahi',
  footerServices: 'Layanan',
  footerContact: 'Hubungi kami',
  rights: 'Hak cipta dilindungi undang-undang.',
  serviceLinks: [
    { to: '/layanan#konsultasi', label: 'Konsultasi studi' },
    { to: '/layanan#bahasa', label: 'Persiapan IELTS dan TOEFL' },
    { to: '/layanan#visa', label: 'Bantuan visa pelajar' },
    { to: '/layanan#beasiswa', label: 'Pendampingan beasiswa' },
  ],
  cta: {
    consult: 'Konsultasi Gratis',
    services: 'Lihat layanan',
    destinations: 'Lihat destinasi',
    about: 'Kenali kami',
    whatsapp: 'Chat via WhatsApp',
    toHome: 'Ke beranda',
  },
  railLabel: 'Geser untuk melihat lainnya',
  notFound: {
    title: 'Halaman ini tidak ditemukan',
    body: 'Alamat yang Anda buka tidak ada atau sudah dipindah. Mulai lagi dari beranda.',
  },
  errorTitle: 'Halaman gagal dimuat',
  errorBody: 'Coba muat ulang. Kalau masih gagal, hubungi kami lewat WhatsApp.',
  reload: 'Muat ulang',
  whatsappGreeting: 'Halo Siger Education, saya ingin konsultasi soal kuliah di luar negeri.',
}

type Ui = typeof ID

const EN: Ui = {
  nav: {
    '/': 'Home',
    '/tentang-kami': 'About Us',
    '/layanan': 'Services',
    '/destinasi': 'Destinations',
    '/kontak': 'Contact',
  },
  mainNav: 'Main navigation',
  language: 'Language',
  toDark: 'Switch to dark mode',
  toLight: 'Switch to light mode',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  menu: 'Menu',
  skip: 'Skip to content',
  home: 'go to home',
  tagline:
    'A study abroad consultancy from Bandar Lampung. We guide you from choosing a campus to departure day.',
  footerExplore: 'Explore',
  footerServices: 'Services',
  footerContact: 'Contact us',
  rights: 'All rights reserved.',
  serviceLinks: [
    { to: '/layanan#konsultasi', label: 'Study consultation' },
    { to: '/layanan#bahasa', label: 'IELTS and TOEFL prep' },
    { to: '/layanan#visa', label: 'Student visa support' },
    { to: '/layanan#beasiswa', label: 'Scholarship guidance' },
  ],
  cta: {
    consult: 'Free Consultation',
    services: 'View services',
    destinations: 'View destinations',
    about: 'Get to know us',
    whatsapp: 'Chat on WhatsApp',
    toHome: 'Back to home',
  },
  railLabel: 'Swipe to see more',
  notFound: {
    title: 'This page could not be found',
    body: 'The address you opened does not exist or has moved. Start again from the home page.',
  },
  errorTitle: 'The page failed to load',
  errorBody: 'Please reload. If it still fails, reach us on WhatsApp.',
  reload: 'Reload',
  whatsappGreeting: 'Hello Siger Education, I would like to ask about studying abroad.',
}

export const UI = { id: ID, en: EN }

export function useUi(): Ui {
  return useT(UI)
}
