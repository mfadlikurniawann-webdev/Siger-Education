import { Children, useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@siger/ui/lib/utils'

type RailProps = {
  children: ReactNode
  className?: string
  /** Lebar tiap kartu di dalam rail; di layar lebar rail biasanya diganti grid oleh pemanggil. */
  itemClassName?: string
  label: string
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Deret kartu yang digeser mendatar dengan snap dan penanda "01 / 03", tanpa garis atau titik progres.
 */
export function Rail({ children, className, itemClassName, label }: RailProps) {
  const ref = useRef<HTMLDivElement>(null)
  const items = Children.toArray(children)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth
      const ratio = max > 0 ? el.scrollLeft / max : 0
      setActive(Math.round(ratio * (items.length - 1)))
    }
    onScroll()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [items.length])

  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8"
      >
        {items.map((child, i) => (
          <div key={i} className={cn('w-[82%] shrink-0 snap-start sm:w-[46%]', itemClassName)}>
            {child}
          </div>
        ))}
      </div>
      <p className="text-sm font-semibold text-ink-secondary tabular-nums" aria-hidden="true">
        {pad(active + 1)} <span className="text-ink-muted">/ {pad(items.length)}</span>
      </p>
    </div>
  )
}
