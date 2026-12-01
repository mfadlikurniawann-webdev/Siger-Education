import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'
import { formatNumber } from '@siger/ui/lib/utils'
import { useReducedMotion } from '@siger/ui/hooks/use-reduced-motion'

type CounterProps = {
  value: number
  duration?: number
  fractionDigits?: number
  className?: string
}

/** Angka yang berhitung naik dari nol setiap kali masuk layar, lalu berhenti tepat di nilainya. */
export function Counter({ value, duration = 1.1, fractionDigits = 0, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { margin: '-8% 0px -8% 0px' })
  const reduced = useReducedMotion()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (reduced) return
    // Di luar layar angka diturunkan diam-diam ke nol supaya berhitung lagi saat kembali.
    const controls = seen
      ? animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: setCurrent })
      : animate(value, 0, { duration: 0.2, onUpdate: setCurrent })
    return () => controls.stop()
  }, [seen, reduced, value, duration])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{formatNumber(value, fractionDigits)}</span>
      <span aria-hidden="true" className="tabular-nums">
        {formatNumber(reduced ? value : current, fractionDigits)}
      </span>
    </span>
  )
}
