import { useRef } from 'react'
import { useInView } from '@siger/ui/hooks/use-in-view'
import { cn } from '@siger/ui/lib/utils'
import { Reveal } from './reveal'

export type Step = { title: string; body: string }

/**
 * Stepper tiga atau empat langkah: nomor dalam kotak di tengah tiap kolom, disambung garis oranye yang
 * tergambar dari kiri saat terlihat. Di ponsel menumpuk tanpa garis.
 */
export function CenteredSteps({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const drawn = useInView(ref)
  const cols = steps.length

  return (
    <ol
      ref={ref}
      className={cn(
        'relative grid gap-10 md:gap-6',
        cols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-[22px] hidden h-px origin-left bg-[linear-gradient(90deg,var(--border-strong),var(--brand-mark),var(--border-strong))] transition-transform duration-500 ease-out-soft md:block',
          drawn ? 'scale-x-100' : 'scale-x-0',
        )}
        style={{ left: `${50 / cols}%`, right: `${50 / cols}%` }}
      />
      {steps.map((step, i) => (
        <Reveal
          effect="zoom"
          as="li"
          key={step.title}
          delay={200 + i * 160}
          className="relative flex flex-col items-center gap-4 text-center"
        >
          <span className="relative z-10 grid size-12 place-items-center rounded-md border border-brand-soft bg-surface text-lg font-bold text-brand tabular-nums shadow-e1 ring-4 ring-brand-tint">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{step.title}</h3>
          <p className="max-w-[340px] text-sm leading-relaxed text-ink-secondary">{step.body}</p>
        </Reveal>
      ))}
    </ol>
  )
}
