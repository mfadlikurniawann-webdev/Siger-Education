import { cn } from '@siger/ui/lib/utils'

/**
 * Satu nama program atau lembaga. `logo` diisi hanya bila berkas logo resmi sudah ada di public/;
 * tanpa logo, nama ditulis sebagai wordmark supaya tidak ada gambar rusak.
 */
export type LogoItem = { name: string; note?: string; logo?: string }

function LogoTile({ item, hidden }: { item: LogoItem; hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden}
      className="group/logo flex h-[76px] min-w-[150px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-md border border-line bg-surface px-6 shadow-e1 transition-[border-color,box-shadow] duration-500 hover:border-brand/40 hover:shadow-e2 sm:h-[96px] sm:min-w-[200px]"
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
          <span className="text-lg font-bold tracking-tight whitespace-nowrap text-title transition-colors duration-500 group-hover/logo:text-brand sm:text-xl">
            {item.name}
          </span>
          {item.note ? (
            <span className="text-xs whitespace-nowrap text-ink-muted">{item.note}</span>
          ) : null}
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
      <LogoRow items={items.slice(0, half)} direction="right" duration={42} />
      <LogoRow items={items.slice(half)} direction="left" duration={38} />
    </div>
  )
}
