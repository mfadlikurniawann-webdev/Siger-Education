import { Counter } from '@siger/ui/kit/counter'
import { Reveal } from '@siger/ui/kit/reveal'
import { cn } from '@siger/ui/lib/utils'

export type StatItem = { value: number; suffix: string; fractionDigits?: number; label: string }

/**
 * Deret angka yang berhitung naik saat terlihat. Varian media untuk di atas foto hero (panel kaca
 * gelap), varian plain untuk section terang.
 */
export function StatRow({
  stats,
  tone = 'plain',
  className,
}: {
  stats: readonly StatItem[]
  tone?: 'plain' | 'media'
  className?: string
}) {
  const media = tone === 'media'
  return (
    <dl
      className={cn(
        'grid grid-cols-3 overflow-hidden rounded-lg',
        media
          ? 'border border-on-media/15 bg-[rgba(var(--scrim-rgb),0.35)] backdrop-blur-xl'
          : 'border border-line bg-surface shadow-e1',
        className,
      )}
    >
      {stats.map((s, i) => (
        <Reveal
          key={s.label}
          delay={i * 90}
          className={cn(
            'flex flex-col gap-1 px-3 py-4 sm:px-6 sm:py-5',
            i > 0 && (media ? 'border-l border-on-media/15' : 'border-l border-line'),
          )}
        >
          <dt
            className={cn(
              'order-2 text-xs leading-snug sm:text-sm',
              media ? 'text-on-media/75' : 'text-ink-secondary',
            )}
          >
            {s.label}
          </dt>
          <dd
            className={cn(
              'order-1 text-2xl font-bold tracking-tight sm:text-4xl',
              media ? 'text-on-media' : 'text-title',
            )}
          >
            <Counter value={s.value} fractionDigits={s.fractionDigits} />
            <span className={media ? 'text-on-media-accent' : 'text-brand'}>{s.suffix}</span>
          </dd>
        </Reveal>
      ))}
    </dl>
  )
}
