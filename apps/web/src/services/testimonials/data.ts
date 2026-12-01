import { useT } from '@siger/ui/i18n/prefs'

/**
 * Testimoni alumni dari situs lama. Foto stok wajah dibuang: yang tampil inisial nama sampai ada
 * foto dan izin dari alumni yang bersangkutan.
 */
export type Testimonial = { name: string; campus: string; quote: string }

const ID: Testimonial[] = [
  {
    name: 'Ahmad Fauzi',
    campus: 'Monash University, Australia',
    quote:
      'Siger Education membantu pendaftaran saya dari awal sampai akhir. Konsultasinya mendalam dan mereka tahu persis apa yang saya butuhkan.',
  },
  {
    name: 'Siti Aminah',
    campus: 'University of Tokyo, Jepang',
    quote:
      'Persiapan JLPT di Siger luar biasa. Pengajarnya sabar dan materinya relevan. Sekarang saya sudah kuliah di Jepang.',
  },
  {
    name: 'Rizky Ramadhan',
    campus: 'University of Birmingham, Inggris',
    quote:
      'Layanan visanya sangat profesional. Semua dokumen diurus rapi sehingga prosesnya terasa mudah dan cepat.',
  },
]

const EN: Testimonial[] = [
  {
    name: 'Ahmad Fauzi',
    campus: 'Monash University, Australia',
    quote:
      'Siger Education helped with my application from start to finish. The consultation was thorough and they knew exactly what I needed.',
  },
  {
    name: 'Siti Aminah',
    campus: 'University of Tokyo, Japan',
    quote:
      'JLPT preparation at Siger was excellent. The tutors were patient and the material was relevant. Now I study in Japan.',
  },
  {
    name: 'Rizky Ramadhan',
    campus: 'University of Birmingham, UK',
    quote:
      'Their visa service was very professional. Every document was handled neatly, so the process felt easy and fast.',
  },
]

export function useTestimonials(): Testimonial[] {
  return useT({ id: ID, en: EN })
}
