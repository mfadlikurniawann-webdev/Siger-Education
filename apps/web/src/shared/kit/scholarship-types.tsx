import { LogoIcon, type LogoIconKey } from '@siger/ui/kit/logo-wall'
import { Reveal } from '@siger/ui/kit/reveal'

export type ScholarshipTypeItem = {
  id: string
  icon: LogoIconKey
  label: string
  description: string
}

/**
 * Empat kategori jenis beasiswa yang didampingi Siger, ditampilkan di atas deret logo beasiswa
 * supaya pengunjung langsung melihat cakupan skema pemerintah, negara tujuan, kampus, dan swasta.
 */
export function ScholarshipTypes({ items }: { items: readonly ScholarshipTypeItem[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((cat, i) => (
        <Reveal key={cat.id} effect="zoom" delay={i * 70}>
          <div className="group flex h-full items-start gap-3.5 rounded-lg border border-line bg-surface p-4 shadow-e1 transition-[border-color,box-shadow,transform] duration-400 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-e2">
            <span className="grid size-10 shrink-0 place-items-center rounded-md bg-brand-tint text-brand-mark transition-colors duration-300 group-hover:bg-brand-fill group-hover:text-on-media">
              <LogoIcon name={cat.icon} className="size-5" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-bold tracking-tight text-title">{cat.label}</h3>
              <p className="text-xs leading-relaxed text-ink-secondary">{cat.description}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
