import type { ReactNode } from 'react'
import { cn } from '@siger/ui/lib/utils'

type SectionProps = {
  children: ReactNode
  id?: string
  className?: string
  /** Latar section; dua warna terang yang berselang-seling, atau indigo tua untuk section penekanan. */
  tone?: 'canvas' | 'subtle' | 'deep'
  spacing?: 'default' | 'compact' | 'none'
}

const TONE = {
  canvas: 'bg-canvas',
  subtle: 'bg-surface-subtle',
  deep: 'bg-brand-strong text-on-media',
} as const

const SPACING = {
  default: 'py-14 md:py-20 lg:py-[120px]',
  compact: 'py-10 md:py-12',
  none: '',
} as const

/** Satu section halaman dengan jarak vertikal 120 px di desktop. */
export function Section({
  children,
  id,
  className,
  tone = 'canvas',
  spacing = 'default',
}: SectionProps) {
  return (
    <section id={id} className={cn('relative', TONE[tone], SPACING[spacing], className)}>
      {children}
    </section>
  )
}

/** Lebar isi 1312 px dengan gutter 64 px di desktop. */
export function Container({
  children,
  className,
  narrow = false,
}: {
  children: ReactNode
  className?: string
  /** Isi selebar 1200 px dengan gutter 120 px, dipakai hero dan section foto. */
  narrow?: boolean
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-5 sm:px-8',
        narrow ? 'max-w-[1440px] lg:px-[120px]' : 'max-w-[1440px] lg:px-16',
        className,
      )}
    >
      {children}
    </div>
  )
}
