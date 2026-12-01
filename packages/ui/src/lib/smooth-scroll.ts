import Lenis from 'lenis'

let instance: Lenis | null = null

/** Satu Lenis untuk seluruh jendela, dibuat sekali oleh shell situs. */
export function startSmoothScroll(): Lenis {
  if (instance) return instance
  instance = new Lenis({
    autoRaf: true,
    // Lerp kecil membuat scroll meluncur halus lalu berhenti lembut, seperti situs referensi.
    lerp: 0.13,
    wheelMultiplier: 1,
    touchMultiplier: 1.2,
  })
  return instance
}

export function stopSmoothScroll(): void {
  instance?.destroy()
  instance = null
}

/** Menggulir ke elemen atau posisi, memakai Lenis bila menyala dan scroll asli bila tidak. */
export function scrollToTarget(target: string | number | HTMLElement, immediate = false): void {
  if (instance) {
    instance.scrollTo(target, { offset: typeof target === 'number' ? 0 : -88, immediate })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
    return
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target
  el?.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' })
}

export function pauseSmoothScroll(paused: boolean): void {
  if (!instance) return
  if (paused) instance.stop()
  else instance.start()
}
