import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void): () => void {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

/** Posisi scroll jendela yang dibulatkan ke kelipatan langkah, supaya render tidak terjadi tiap piksel. */
export function useScrollY(step = 8): number {
  return useSyncExternalStore(
    subscribe,
    () => Math.round(window.scrollY / step) * step,
    () => 0,
  )
}
