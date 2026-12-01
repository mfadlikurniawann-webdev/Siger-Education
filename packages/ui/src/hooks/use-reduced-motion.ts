import { useReducedMotion as useMotionReducedMotion } from 'motion/react'
import { CAPTURE_MODE } from '@siger/ui/config/capture'

/** True bila pengunjung meminta gerak dikurangi, atau halaman sedang direkam dalam mode capture. */
export function useReducedMotion(): boolean {
  const reduced = useMotionReducedMotion() ?? false
  return CAPTURE_MODE || reduced
}
