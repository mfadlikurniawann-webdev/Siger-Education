/**
 * Arah gulir terakhir untuk seluruh halaman, dibaca animasi reveal saat dimulai. Satu listener pasif
 * dipasang sekali; Lenis menggulir lewat window sehingga ikut terbaca.
 */
let direction: 'up' | 'down' = 'down'
let lastY = 0
let installed = false

export function scrollDirection(): 'up' | 'down' {
  if (!installed && typeof window !== 'undefined') {
    installed = true
    lastY = window.scrollY
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY
        if (Math.abs(y - lastY) < 2) return
        direction = y > lastY ? 'down' : 'up'
        lastY = y
      },
      { passive: true },
    )
  }
  return direction
}
