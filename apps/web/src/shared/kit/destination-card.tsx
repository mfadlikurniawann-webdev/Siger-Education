import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Media } from '@siger/ui/kit/media'
import { TiltCard } from '@siger/ui/kit/tilt-card'
import { cn } from '@siger/ui/lib/utils'

export type DestinationCardData = {
  id: string
  name: string
  campuses: readonly string[]
  note: string
  image: string
  imageAlt: string
}

/**
 * Kartu negara tujuan: foto penuh dengan panel kaca di bawah berisi nama, catatan, dan contoh
 * kampus. Foto membesar pelan saat disorot.
 */
export function DestinationCard({
  item,
  to,
  className,
  tall = false,
}: {
  item: DestinationCardData
  to: string
  className?: string
  /** Kartu besar di bento Beranda. */
  tall?: boolean
}) {
  return (
    <TiltCard strength={5} className={cn('rounded-lg', className)}>
      <Link
        to={to}
        className={cn(
          'group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-lg bg-brand-strong shadow-e2 ring-1 ring-on-media/10 ring-inset',
          tall ? 'min-h-[420px] lg:min-h-[560px]' : 'min-h-[340px] lg:min-h-[300px]',
        )}
      >
        <Media
          src={item.image}
          alt={item.imageAlt}
          className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(var(--scrim-rgb),0.9)_0%,rgba(var(--scrim-rgb),0.24)_55%,transparent_100%)]"
        />
        <div className="flex items-end justify-between gap-4 p-5 sm:p-6">
          <div className="flex flex-col gap-2">
            <h3 className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-on-media">
              <MapPin aria-hidden="true" className="size-5 shrink-0 text-on-media-accent" />
              {item.name}
            </h3>
            <p className="text-sm text-on-media/85">{item.note}</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {item.campuses.map((campus) => (
                <span
                  key={campus}
                  className="rounded-full border border-on-media/20 bg-[rgba(var(--scrim-rgb),0.45)] px-2.5 py-0.5 text-[11px] font-medium text-on-media-accent backdrop-blur-md"
                >
                  {campus}
                </span>
              ))}
            </div>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-on-media/30 bg-on-media/10 text-on-media backdrop-blur-md transition-[background-color,color,transform] duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:bg-on-media group-hover:text-brand-strong">
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </span>
        </div>
      </Link>
    </TiltCard>
  )
}
