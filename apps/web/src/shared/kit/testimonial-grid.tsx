import { Star } from 'lucide-react'
import { Reveal } from '@siger/ui/kit/reveal'
import { TiltCard } from '@siger/ui/kit/tilt-card'
import { Rail } from '@siger/ui/kit/rail'

export type TestimonialItem = { name: string; campus: string; quote: string }

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <TiltCard strength={5} className="rounded-lg">
      <figure className="flex h-full flex-col justify-between gap-8 rounded-lg border border-line bg-surface p-7 shadow-e1 transition-[border-color,box-shadow] duration-500 hover:border-brand/35 hover:shadow-e3 sm:p-8">
        <div className="flex flex-col gap-4">
          <div aria-hidden="true" className="flex items-center gap-1 text-brand-mark">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-current" />
            ))}
          </div>
          <blockquote className="text-base leading-relaxed text-ink md:text-lg">
            “{item.quote}”
          </blockquote>
        </div>
        <figcaption className="flex items-center gap-3.5 border-t border-line pt-5">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-strong text-sm font-bold text-on-media ring-2 ring-brand-soft"
          >
            {initials(item.name)}
          </span>
          <span className="flex flex-col">
            <span className="font-semibold text-ink">{item.name}</span>
            <span className="text-sm text-ink-secondary">{item.campus}</span>
          </span>
        </figcaption>
      </figure>
    </TiltCard>
  )
}

/** Tiga testimoni: grid di desktop, rail geser di ponsel. Inisial menggantikan foto wajah. */
export function TestimonialGrid({
  items,
  railLabel,
}: {
  items: readonly TestimonialItem[]
  railLabel: string
}) {
  return (
    <>
      <div className="hidden gap-6 md:grid md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.name} effect="zoom" delay={i * 120} className="h-full">
            <TestimonialCard item={item} />
          </Reveal>
        ))}
      </div>
      <Rail label={railLabel} className="md:hidden">
        {items.map((item) => (
          <TestimonialCard key={item.name} item={item} />
        ))}
      </Rail>
    </>
  )
}
