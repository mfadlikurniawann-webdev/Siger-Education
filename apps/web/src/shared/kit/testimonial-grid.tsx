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
      <figure className="flex h-full flex-col justify-between gap-8 rounded-lg border border-line bg-surface p-7 shadow-e1 sm:p-8">
        <blockquote className="text-base leading-relaxed text-ink md:text-lg">
          <span aria-hidden="true" className="mb-3 block text-5xl leading-none text-brand-mark">
            “
          </span>
          {item.quote}
        </blockquote>
        <figcaption className="flex items-center gap-3.5 border-t border-line pt-5">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-strong text-sm font-bold text-on-media"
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
