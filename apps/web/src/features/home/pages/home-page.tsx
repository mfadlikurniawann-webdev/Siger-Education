import { MapPin } from 'lucide-react'
import { PageHero } from '@siger/ui/kit/page-hero'
import { LinkButton } from '@siger/ui/kit/link-button'
import { Container, Section } from '@siger/ui/kit/section'
import { SectionTitle } from '@siger/ui/kit/section-title'
import { CenteredSteps } from '@siger/ui/kit/centered-steps'
import { CtaCard } from '@siger/ui/kit/cta-card'
import { useCompany } from '@/services/company'
import { useTestimonials } from '@/services/testimonials'
import { CONTACT_PATH } from '@/shared/config/site'
import { StatRow } from '@/shared/kit/stat-row'
import { TestimonialGrid } from '@/shared/kit/testimonial-grid'
import { useUi } from '@/shared/i18n/ui'
import {
  AboutTeaser,
  DestinationSection,
  ProgramSection,
  ScholarshipSection,
} from '../components/home-sections'
import { useCopy } from '../copy'

export function HomePage() {
  const { HERO, PROCESS, TESTIMONIALS, CTA } = useCopy()
  const { STATS, PROCESS: STEPS } = useCompany()
  const testimonials = useTestimonials()
  const ui = useUi()
  return (
    <>
      <PageHero
        height="full"
        image="/images/photos/graduation-caps.webp"
        imageAlt={HERO.imageAlt}
        imagePosition="center 35%"
        above={
          <span className="inline-flex items-center gap-2 rounded-full border border-on-media/20 bg-[rgba(var(--scrim-rgb),0.42)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-on-media backdrop-blur-md">
            <MapPin aria-hidden="true" className="size-3.5 text-on-media-accent" />
            {HERO.badge}
          </span>
        }
        title={HERO.title}
        description={HERO.description}
        actions={
          <>
            <LinkButton to={CONTACT_PATH} size="lg" icon="arrow">
              {ui.cta.consult}
            </LinkButton>
            <LinkButton to="/layanan" size="lg" variant="glass">
              {ui.cta.services}
            </LinkButton>
          </>
        }
        below={
          <StatRow stats={STATS.slice(0, 2)} tone="media" className="max-w-[520px] grid-cols-2" />
        }
      />
      <ScholarshipSection />
      <AboutTeaser />
      <ProgramSection />
      <DestinationSection />
      <Section tone="subtle">
        <Container className="flex flex-col gap-14">
          <SectionTitle
            lead={PROCESS.lead}
            muted={PROCESS.muted}
            description={PROCESS.description}
            align="center"
          />
          <CenteredSteps steps={STEPS} />
        </Container>
      </Section>
      <Section>
        <Container className="flex flex-col gap-12">
          <SectionTitle
            lead={TESTIMONIALS.lead}
            muted={TESTIMONIALS.muted}
            description={TESTIMONIALS.description}
          />
          <TestimonialGrid items={testimonials} railLabel={ui.railLabel} />
        </Container>
      </Section>
      <CtaCard
        lead={CTA.lead}
        muted={CTA.muted}
        description={CTA.description}
        image="/images/photos/study-desk-notes.webp"
        imageAlt={CTA.imageAlt}
        actions={
          <>
            <LinkButton to={CONTACT_PATH} size="lg" icon="arrow">
              {ui.cta.consult}
            </LinkButton>
          </>
        }
      />
    </>
  )
}
