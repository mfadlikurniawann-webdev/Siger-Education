import { useT } from '@siger/ui/i18n/prefs'

/** Kunci jenjang; disimpan dalam Bahasa Indonesia dan diberi label sesuai bahasa aktif. */
export const LEVELS = ['S1', 'S2', 'S3', 'Kursus bahasa'] as const
export type Level = (typeof LEVELS)[number]

const ID = {
  HERO: {
    title: '*Konsultasi gratis,*\nkami balas di hari kerja',
    description: 'Isi formulir singkat atau hubungi konsultan kami secara langsung.',
    imageAlt: 'Buku catatan, laptop, dan kopi di meja belajar',
  },
  DIRECT: {
    lead: 'Kontak',
    muted: 'langsung',
    description: 'Pilih saluran yang paling nyaman untuk Anda.',
    whatsappTitle: 'Chat WhatsApp',
    email: 'Email',
    office: 'Kantor',
  },
  FORM: {
    title: 'Ceritakan rencana studi Anda',
    name: 'Nama lengkap *',
    namePlaceholder: 'Contoh: Rina Lestari',
    email: 'Email *',
    emailPlaceholder: 'nama@email.com',
    phone: 'Nomor WhatsApp *',
    phonePlaceholder: '+62 812 3456 7890',
    level: 'Jenjang yang dituju',
    programs: 'Layanan yang diminati',
    destinations: 'Negara tujuan',
    many: 'Boleh lebih dari satu',
    message: 'Pesan',
    messagePlaceholder: 'Jurusan impian, rencana tahun berangkat, atau pertanyaan lain',
    submit: 'Kirim lewat WhatsApp',
    sentTitle: 'Pesan siap dikirim',
    sentBody: 'Lanjutkan di WhatsApp yang telah terbuka. Konsultan kami akan membalas dari sana.',
    sentHome: 'Kembali ke beranda',
    sentAgain: 'Isi form lagi',
    levels: { S1: 'S1', S2: 'S2', S3: 'S3', 'Kursus bahasa': 'Kursus bahasa' } as Record<
      Level,
      string
    >,
    errors: {
      name: 'Tulis nama lengkap Anda.',
      email: 'Tulis alamat email yang benar, misalnya nama@email.com.',
      phone: 'Tulis nomor WhatsApp 9 sampai 15 angka, boleh diawali +62.',
      message: 'Pesan paling panjang 1.000 huruf.',
    },
    text: {
      hello: (name: string) => `Halo Siger Education, saya ${name}.`,
      level: 'Jenjang',
      programs: 'Layanan',
      destinations: 'Negara tujuan',
      message: 'Pesan',
    },
  },
}

export type ContactCopy = typeof ID
export type FormCopy = ContactCopy['FORM']

const EN: ContactCopy = {
  HERO: {
    title: '*Free consultation,*\nwe reply on working days',
    description: 'Fill in the short form or reach our consultants directly.',
    imageAlt: 'Notebook, laptop, and coffee on a study desk',
  },
  DIRECT: {
    lead: 'Direct',
    muted: 'contact',
    description: 'Choose the channel that suits you best.',
    whatsappTitle: 'WhatsApp chat',
    email: 'Email',
    office: 'Office',
  },
  FORM: {
    title: 'Tell us about your study plan',
    name: 'Full name *',
    namePlaceholder: 'Example: Rina Lestari',
    email: 'Email *',
    emailPlaceholder: 'name@email.com',
    phone: 'WhatsApp number *',
    phonePlaceholder: '+62 812 3456 7890',
    level: 'Study level',
    programs: 'Services of interest',
    destinations: 'Target country',
    many: 'Choose any',
    message: 'Message',
    messagePlaceholder: 'Dream major, planned departure year, or other questions',
    submit: 'Send via WhatsApp',
    sentTitle: 'Message ready to send',
    sentBody: 'Continue in the WhatsApp window that opened. Our consultant will reply there.',
    sentHome: 'Back to home',
    sentAgain: 'Fill in again',
    levels: {
      S1: 'Bachelor',
      S2: 'Master',
      S3: 'Doctorate',
      'Kursus bahasa': 'Language course',
    },
    errors: {
      name: 'Please enter your full name.',
      email: 'Please enter a valid email, for example name@email.com.',
      phone: 'Please enter a WhatsApp number of 9 to 15 digits, +62 allowed.',
      message: 'Message can be at most 1,000 characters.',
    },
    text: {
      hello: (name: string) => `Hello Siger Education, I am ${name}.`,
      level: 'Level',
      programs: 'Services',
      destinations: 'Target country',
      message: 'Message',
    },
  },
}

export function useCopy(): ContactCopy {
  return useT({ id: ID, en: EN })
}
