import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Briefcase,
  Compass,
  GraduationCap,
  Languages,
  Plane,
  Star,
  type LucideIcon,
} from 'lucide-react'
import { Container, Section } from '@siger/ui/kit/section'
import { SectionTitle } from '@siger/ui/kit/section-title'
import { Reveal } from '@siger/ui/kit/reveal'
import { PerspectiveMedia } from '@siger/ui/kit/perspective-media'
import { LinkButton } from '@siger/ui/kit/link-button'
import { LogoWall } from '@siger/ui/kit/logo-wall'
import { TiltCard } from '@siger/ui/kit/tilt-card'
import { Rail } from '@siger/ui/kit/rail'
import { cn, formatNumber } from '@siger/ui/lib/utils'
import { useCompany } from '@/services/company'
import { usePrograms } from '@/services/programs'
import { useDestinations } from '@/services/destinations'
import { useScholarships, useScholarshipCategories } from '@/services/scholarships'
import { DestinationCard } from '@/shared/kit/destination-card'
import { ScholarshipTypes } from '@/shared/kit/scholarship-types'
import { useUi } from '@/shared/i18n/ui'
import { useCopy } from '../copy'

const pad = (n: number) => String(n).padStart(2, '0')

const PROGRAM_ICONS: Record<string, LucideIcon> = {
  konsultasi: Compass,
  pendaftaran: GraduationCap,
  visa: Plane,
  bahasa: Languages,
  beasiswa: Award,
  karir: Briefcase,
}

/** Program beasiswa dengan ikon emblem dan kategori skema beasiswa yang didampingi Siger. */
export function ScholarshipSection() {
  const { SCHOLARSHIP } = useCopy()
  const items = useScholarships()
  const categories = useScholarshipCategories()
  return (
    <Section spacing="compact" className="border-b border-line pt-14 lg:pt-20">
      <Container className="mb-8 flex flex-col gap-8">
        <SectionTitle
          lead={SCHOLARSHIP.lead}
          muted={SCHOLARSHIP.muted}
          description={SCHOLARSHIP.description}
          size="md"
        />
        <ScholarshipTypes items={categories} />
      </Container>
      <LogoWall items={items} />
    </Section>
  )
}

/** Cerita singkat: foto miring 3D dengan panel kepuasan siswa, teks dan tautan ke Tentang Kami. */
export function AboutTeaser() {
  const { ABOUT } = useCopy()
  const { STORY, STATS } = useCompany()
  const ui = useUi()
  const rating = STATS[STATS.length - 1]
  return (
    <Section>
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <PerspectiveMedia
              src="/images/photos/students-library-table.webp"
              alt={ABOUT.imageAlt}
              rotateY={8}
              rotateX={2}
              rounded="rounded-xl"
              className="aspect-[4/3.4] w-full"
            />
            <Reveal
              effect="zoom"
              delay={300}
              className="absolute -right-2 -bottom-8 sm:-right-6 lg:-right-10"
            >
              <div className="glass-panel flex items-center gap-4 rounded-lg px-5 py-4">
                <span className="grid size-12 place-items-center rounded-md bg-brand-tint text-brand-mark">
                  <Star aria-hidden="true" className="size-6 fill-current" />
                </span>
                <span className="flex flex-col">
                  <span className="text-3xl leading-none font-bold tracking-tight text-title">
                    {formatNumber(rating.value, rating.fractionDigits)}
                    <span className="text-lg text-ink-muted">{rating.suffix}</span>
                  </span>
                  <span className="mt-1 text-xs font-semibold tracking-[0.12em] text-ink-secondary uppercase">
                    {ABOUT.ratingLabel}
                  </span>
                </span>
              </div>
            </Reveal>
          </div>
          <div className="flex flex-col gap-6">
            <SectionTitle lead={ABOUT.lead} muted={ABOUT.muted} />
            {STORY.map((p, i) => (
              <Reveal
                key={i}
                as="p"
                effect="blur"
                delay={200 + i * 120}
                className="text-base leading-relaxed text-ink-secondary md:text-lg"
              >
                {p}
              </Reveal>
            ))}
            <Reveal delay={480}>
              <LinkButton to="/tentang-kami" variant="white" icon="arrow">
                {ui.cta.about}
              </LinkButton>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  )
}

function ProgramCard({
  index,
  id,
  title,
  summary,
  more,
}: {
  index: number
  id: string
  title: string
  summary: string
  more: string
}) {
  const Icon = PROGRAM_ICONS[id] ?? Compass
  return (
    <TiltCard strength={5} className="rounded-lg">
      <Link
        to={`/layanan#${id}`}
        className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-lg border border-line bg-surface p-7 shadow-e1 transition-[border-color,box-shadow] duration-500 hover:border-brand/40 hover:shadow-e3"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-mark transition-transform duration-500 ease-out-soft group-hover:scale-x-100"
        />
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex h-8 items-center rounded-full border border-line bg-surface-subtle px-3 text-xs font-semibold text-brand tabular-nums">
            {pad(index + 1)}
          </span>
          <span className="grid size-10 place-items-center rounded-md border border-brand-soft bg-brand-tint text-brand-mark transition-[background-color,color,transform] duration-400 group-hover:scale-105 group-hover:border-brand-fill group-hover:bg-brand-fill group-hover:text-on-media">
            <Icon aria-hidden="true" className="size-5" />
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-title transition-colors duration-300 group-hover:text-brand">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary">{summary}</p>
        </div>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-brand">
          {more}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </Link>
    </TiltCard>
  )
}

/** Enam layanan bernomor: grid tiga kolom di desktop, rail di ponsel. */
export function ProgramSection() {
  const { PROGRAMS } = useCopy()
  const programs = usePrograms()
  const ui = useUi()
  return (
    <Section tone="subtle">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionTitle
            lead={PROGRAMS.lead}
            muted={PROGRAMS.muted}
            description={PROGRAMS.description}
          />
          <Reveal delay={200}>
            <LinkButton to="/layanan" variant="white" icon="arrow">
              {ui.cta.services}
            </LinkButton>
          </Reveal>
        </div>
        <div className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal key={p.id} effect="zoom" delay={(i % 3) * 110} className="h-full">
              <ProgramCard index={i} more={PROGRAMS.more} {...p} />
            </Reveal>
          ))}
        </div>
        <Rail label={ui.railLabel} className="md:hidden">
          {programs.map((p, i) => (
            <ProgramCard key={p.id} index={i} more={PROGRAMS.more} {...p} />
          ))}
        </Rail>
      </Container>
    </Section>
  )
}

/** Bento negara tujuan: kartu pertama selebar dua kolom di desktop, rail di ponsel. */
export function DestinationSection() {
  const { DESTINATIONS } = useCopy()
  const items = useDestinations()
  const ui = useUi()
  return (
    <Section>
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionTitle
            lead={DESTINATIONS.lead}
            muted={DESTINATIONS.muted}
            description={DESTINATIONS.description}
          />
          <Reveal delay={200}>
            <LinkButton to="/destinasi" variant="white" icon="arrow">
              {ui.cta.destinations}
            </LinkButton>
          </Reveal>
        </div>
        <div className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {items.map((d, i) => (
            <Reveal
              key={d.id}
              effect="clip"
              delay={(i % 3) * 90}
              className={cn('h-full', i === 0 && 'lg:col-span-2')}
            >
              <DestinationCard item={d} to={`/destinasi#${d.id}`} className="h-full" />
            </Reveal>
          ))}
        </div>
        <Rail label={ui.railLabel} className="md:hidden">
          {items.map((d) => (
            <DestinationCard key={d.id} item={d} to={`/destinasi#${d.id}`} />
          ))}
        </Rail>
      </Container>
    </Section>
  )
}
