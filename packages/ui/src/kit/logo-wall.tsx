import {
  Award,
  BookOpenCheck,
  Briefcase,
  Building2,
  Compass,
  Crown,
  Feather,
  Globe,
  GraduationCap,
  Landmark,
  Sparkles,
  Star,
  Sun,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@siger/ui/lib/utils'

const ICONS = {
  landmark: Landmark,
  graduation: GraduationCap,
  book: BookOpenCheck,
  sun: Sun,
  globe: Globe,
  star: Star,
  crown: Crown,
  award: Award,
  building: Building2,
  compass: Compass,
  trophy: Trophy,
  briefcase: Briefcase,
  sparkles: Sparkles,
  feather: Feather,
} as const satisfies Record<string, LucideIcon>

export type LogoIconKey = keyof typeof ICONS

/** Menampilkan ikon yang sesuai dengan kunci ikon pada kartu beasiswa. */
export function LogoIcon({ name, className }: { name?: LogoIconKey; className?: string }) {
  const Icon = name ? ICONS[name] : Award
  return <Icon aria-hidden="true" className={className} />
}

/**
 * Satu nama program atau lembaga. `logo` diisi hanya bila berkas logo resmi sudah ada di public/;
 * tanpa logo, ikon relevan dan nama program ditampilkan sebagai kartu emblem.
 */
export type LogoItem = {
  name: string
  note?: string
  category?: string
  icon?: LogoIconKey
  logo?: string
}

function LogoTile({ item, hidden }: { item: LogoItem; hidden?: boolean }) {
  const Icon = item.icon ? ICONS[item.icon] : Award

  return (
    <li
      aria-hidden={hidden}
      className={cn(
        'group/logo flex shrink-0 items-center rounded-lg border border-line bg-surface shadow-e1 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-e2',
        item.logo
          ? 'h-[76px] min-w-[150px] justify-center px-6 sm:h-[96px] sm:min-w-[200px]'
          : 'min-w-[220px] gap-3.5 px-4 py-3.5 sm:min-w-[255px] sm:px-5 sm:py-4',
      )}
    >
      {item.logo ? (
        <img
          src={item.logo}
          alt={hidden ? '' : item.name}
          loading="lazy"
          draggable={false}
          className="max-h-12 w-auto max-w-[140px] object-contain opacity-70 grayscale transition-[opacity,filter] duration-500 group-hover/logo:opacity-100 group-hover/logo:grayscale-0"
        />
      ) : (
        <>
          <span className="grid size-11 shrink-0 place-items-center rounded-md border border-brand-soft bg-brand-tint text-brand-mark transition-[background-color,color,border-color,transform] duration-500 group-hover/logo:scale-105 group-hover/logo:border-brand-fill group-hover/logo:bg-brand-fill group-hover/logo:text-on-media">
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-base font-bold tracking-tight text-title transition-colors duration-300 group-hover/logo:text-brand sm:text-lg">
              {item.name}
            </span>
            {item.note || item.category ? (
              <div className="flex items-center gap-1.5 text-xs whitespace-nowrap text-ink-muted">
                {item.note ? <span>{item.note}</span> : null}
                {item.note && item.category ? <span aria-hidden="true">/</span> : null}
                {item.category ? (
                  <span className="font-medium text-brand">{item.category}</span>
                ) : null}
              </div>
            ) : null}
          </div>
        </>
      )}
    </li>
  )
}

/** Satu baris yang mengalir terus; isinya digandakan supaya sambungan putarannya tidak terlihat. */
function LogoRow({
  items,
  direction,
  duration,
}: {
  items: readonly LogoItem[]
  direction: 'left' | 'right'
  duration: number
}) {
  const repeated = [...items, ...items]
  return (
    <div className="mask-fade-x flex overflow-hidden py-1">
      <ul
        className="flex w-max gap-4 pr-4 [animation-iteration-count:infinite] [animation-timing-function:linear] hover:[animation-play-state:paused]"
        style={{
          animationName: direction === 'left' ? 'marquee-left' : 'marquee-right',
          animationDuration: `${duration}s`,
        }}
      >
        {repeated.map((item, i) => (
          <LogoTile key={`a-${i}`} item={item} hidden={i >= items.length} />
        ))}
        {repeated.map((item, i) => (
          <LogoTile key={`b-${i}`} item={item} hidden />
        ))}
      </ul>
    </div>
  )
}

/**
 * Deret program atau lembaga dalam dua baris yang berjalan sendiri ke arah berlawanan, berhenti
 * saat disorot. Satu baris saja bila isinya sedikit.
 */
export function LogoWall({ items, className }: { items: readonly LogoItem[]; className?: string }) {
  if (items.length < 8) {
    return (
      <div className={className}>
        <LogoRow items={items} direction="left" duration={36} />
      </div>
    )
  }
  const half = Math.ceil(items.length / 2)
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <LogoRow items={items.slice(0, half)} direction="right" duration={48} />
      <LogoRow items={items.slice(half)} direction="left" duration={44} />
    </div>
  )
}
