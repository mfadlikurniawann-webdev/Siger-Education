import { PageHero } from '@siger/ui/kit/page-hero'
import { LinkButton } from '@siger/ui/kit/link-button'
import { Container, Section } from '@siger/ui/kit/section'
import { SectionTitle } from '@siger/ui/kit/section-title'
import { Reveal } from '@siger/ui/kit/reveal'
import { PerspectiveMedia } from '@siger/ui/kit/perspective-media'
import { TiltCard } from '@siger/ui/kit/tilt-card'
import { CtaCard } from '@siger/ui/kit/cta-card'
import { useCompany } from '@/services/company'
import { CONTACT_PATH } from '@/shared/config/site'
import { StatRow } from '@/shared/kit/stat-row'
import { useUi } from '@/shared/i18n/ui'
import { useCopy } from '../copy'

const pad = (n: number) => String(n).padStart(2, '0')

export function AboutPage() {
  const { HERO, STORY, VALUES, STATS, CTA } = useCopy()
  const company = useCompany()
  const ui = useUi()
  return (
    <>
      <PageHero
        image="/images/photos/seminar-room.webp"
        imageAlt={HERO.imageAlt}
        title={HERO.title}
        description={HERO.description}
        titleSize="lg"
      />

      <Section>
        <Container narrow>
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_440px] lg:gap-20">
            <div className="flex flex-col gap-6">
              <SectionTitle lead={STORY.lead} muted={STORY.muted} />
              {company.STORY.map((p, i) => (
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
            </div>
            <PerspectiveMedia
              src="/images/photos/students-group-outdoor.webp"
              alt={STORY.imageAlt}
              rotateY={-8}
              rotateX={2}
              className="mx-auto aspect-[4/5] w-full max-w-[440px]"
              imageClassName="object-[center_35%]"
            />
          </div>
        </Container>
      </Section>

      <Section tone="subtle">
        <Container className="flex flex-col gap-12">
          <SectionTitle lead={VALUES.lead} muted={VALUES.muted} description={VALUES.description} />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {company.VALUES.map((v, i) => (
              <Reveal as="li" key={v.name} effect="zoom" delay={i * 110} className="h-full">
                <TiltCard strength={5} className="rounded-lg">
                  <div className="flex h-full flex-col gap-10 rounded-lg border border-line bg-surface p-7 shadow-e1">
                    <span className="text-sm font-semibold text-brand tabular-nums">
                      {pad(i + 1)}
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-xl font-semibold tracking-tight text-title">{v.name}</h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">{v.text}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-10">
          <SectionTitle lead={STATS.lead} muted={STATS.muted} description={STATS.description} />
          <StatRow stats={company.STATS} />
        </Container>
      </Section>

      <CtaCard
        lead={CTA.lead}
        muted={CTA.muted}
        description={CTA.description}
        image="/images/photos/students-laptops-cafe.webp"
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
