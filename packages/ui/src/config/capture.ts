/**
 * Mode capture (`?capture` di alamat): halaman dirender diam dalam keadaan akhirnya supaya bisa
 * direkam utuh ke Figma. Animasi masuk dilewati, video diganti frame poster, dan Lenis mati.
 */
export const CAPTURE_MODE =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('capture')
