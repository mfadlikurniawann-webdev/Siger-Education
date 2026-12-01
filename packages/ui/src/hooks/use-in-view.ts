import type { RefObject } from 'react'
import { useInView as useMotionInView } from 'motion/react'

/** Bernilai true sejak elemen pertama kali masuk layar, lalu tetap true; dari Motion. */
export function useInView(ref: RefObject<Element | null>, margin = '0px 0px -12% 0px'): boolean {
  return useMotionInView(ref, { once: true, margin: margin as `${number}px` })
}
