import { PageHero } from '@siger/ui/kit/page-hero'
import { LinkButton } from '@siger/ui/kit/link-button'
import { Container, Section } from '@siger/ui/kit/section'
import { SectionTitle } from '@siger/ui/kit/section-title'
import { Reveal } from '@siger/ui/kit/reveal'
import { LogoWall } from '@siger/ui/kit/logo-wall'
import { CtaCard } from '@siger/ui/kit/cta-card'
import { useDestinations } from '@/services/destinations'
import { useScholarships, useScholarshipCategories } from '@/services/scholarships'
import { CONTACT_PATH } from '@/shared/config/site'
import { DestinationCard } from '@/shared/kit/destination-card'
import { ScholarshipTypes } from '@/shared/kit/scholarship-types'
import { useUi } from '@/shared/i18n/ui'
import { useCopy } from '../copy'

export function DestinationsPage() {
  const { HERO, LIST, SCHOLARSHIP, CTA } = useCopy()
  const destinations = useDestinations()
  const scholarships = useScholarships()
  const categories = useScholarshipCategories()
  const ui = useUi()
  return (
    <>
      <PageHero
        image="/images/destinations/london-thames.webp"
        imageAlt={HERO.imageAlt}
        title={HERO.title}
        description={HERO.description}
        titleSize="lg"
      />

      <Section>
        <Container className="flex flex-col gap-12">
          <SectionTitle lead={LIST.lead} muted={LIST.muted} description={LIST.description} />
          <div className="grid gap-5 md:grid-cols-2">
            {destinations.map((d, i) => (
              <Reveal
                key={d.id}
                id={d.id}
                effect="clip"
                delay={(i % 2) * 110}
                className="scroll-mt-28"
              >
                <DestinationCard item={d} to={`${CONTACT_PATH}?negara=${d.id}`} tall />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="subtle" spacing="compact" className="py-14 lg:py-20">
        <Container className="mb-8 flex flex-col gap-8">
          <SectionTitle
            lead={SCHOLARSHIP.lead}
            muted={SCHOLARSHIP.muted}
            description={SCHOLARSHIP.description}
            size="md"
          />
          <ScholarshipTypes items={categories} />
        </Container>
        <LogoWall items={scholarships} />
      </Section>

      <CtaCard
        lead={CTA.lead}
        muted={CTA.muted}
        description={CTA.description}
        image="/images/photos/student-laptop-headphones.webp"
        imageAlt={CTA.imageAlt}
        actions={
          <LinkButton to={CONTACT_PATH} size="lg" icon="arrow">
            {ui.cta.consult}
          </LinkButton>
        }
      />
    </>
  )
}
