import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@siger/ui/kit/reveal'
import { PerspectiveMedia } from '@siger/ui/kit/perspective-media'
import { cn } from '@siger/ui/lib/utils'
import type { Program } from '@/services/programs'
import { CONTACT_PATH } from '@/shared/config/site'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Satu baris per layanan: foto miring 3D di satu sisi, nomor, judul, ringkasan, dan daftar yang
 * didapat di sisi lain. Sisi foto bergantian supaya halaman panjang tidak monoton.
 */
export function ProgramRows({
  programs,
  includesLabel,
  askLabel,
}: {
  programs: readonly Program[]
  includesLabel: string
  askLabel: string
}) {
  return (
    <div className="flex flex-col gap-20 lg:gap-28">
      {programs.map((p, i) => {
        const flip = i % 2 === 1
        return (
          <article
            key={p.id}
            id={p.id}
            className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20"
          >
            <PerspectiveMedia
              src={p.image}
              rotateY={flip ? -7 : 7}
              rotateX={2}
              className={cn('aspect-[4/3] w-full', flip && 'lg:order-2')}
            />
            <div className="flex flex-col gap-5">
              <Reveal as="p" className="text-sm font-semibold text-brand tabular-nums">
                {pad(i + 1)} / {pad(programs.length)}
              </Reveal>
              <Reveal
                as="h3"
                delay={80}
                className="text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] leading-tight font-bold tracking-tight text-title"
              >
                {p.title}
              </Reveal>
              <Reveal
                as="p"
                effect="blur"
                delay={160}
                className="max-w-lg text-base leading-relaxed text-ink-secondary md:text-lg"
              >
                {p.summary}
              </Reveal>
              <Reveal delay={240} className="flex flex-col gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-ink-muted uppercase">
                  {includesLabel}
                </p>
                <ol className="flex flex-col border-t border-line">
                  {p.includes.map((item, j) => (
                    <li
                      key={item}
                      className="grid grid-cols-[32px_1fr] items-baseline border-b border-line py-3 text-[15px] text-ink"
                    >
                      <span className="text-xs font-semibold text-brand tabular-nums">
                        {pad(j + 1)}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={320}>
                <Link
                  to={`${CONTACT_PATH}?layanan=${p.id}`}
                  className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
                >
                  {askLabel}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            </div>
          </article>
        )
      })}
    </div>
  )
}
