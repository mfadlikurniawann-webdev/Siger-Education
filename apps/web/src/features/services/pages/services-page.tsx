import { PageHero } from '@siger/ui/kit/page-hero'
import { LinkButton } from '@siger/ui/kit/link-button'
import { Container, Section } from '@siger/ui/kit/section'
import { SectionTitle } from '@siger/ui/kit/section-title'
import { CenteredSteps } from '@siger/ui/kit/centered-steps'
import { FaqList } from '@siger/ui/kit/faq-list'
import { CtaCard } from '@siger/ui/kit/cta-card'
import { WhatsAppIcon } from '@siger/ui/ui/brand-icons'
import { useCompany } from '@/services/company'
import { usePrograms } from '@/services/programs'
import { CONTACT_PATH, whatsappUrl } from '@/shared/config/site'
import { useUi } from '@/shared/i18n/ui'
import { ProgramRows } from '../components/program-rows'
import { useCopy } from '../copy'

export function ServicesPage() {
  const { HERO, LIST, PROCESS, FAQ, CTA } = useCopy()
  const programs = usePrograms()
  const { PROCESS: STEPS } = useCompany()
  const ui = useUi()
  return (
    <>
      <PageHero
        image="/images/photos/library-aisle.webp"
        imageAlt={HERO.imageAlt}
        title={HERO.title}
        description={HERO.description}
        titleSize="lg"
        actions={
          <LinkButton to={CONTACT_PATH} size="lg" icon="arrow">
            {ui.cta.consult}
          </LinkButton>
        }
      />

      <Section>
        <Container narrow className="flex flex-col gap-16 lg:gap-24">
          <SectionTitle lead={LIST.lead} muted={LIST.muted} description={LIST.description} />
          <ProgramRows programs={programs} includesLabel={LIST.includes} askLabel={LIST.ask} />
        </Container>
      </Section>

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
        <Container className="grid gap-12 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionTitle
              lead={FAQ.lead}
              muted={FAQ.muted}
              description={FAQ.description}
              size="md"
            />
            <div>
              <LinkButton
                to={whatsappUrl(ui.whatsappGreeting)}
                variant="white"
                leading={<WhatsAppIcon className="size-4 text-whatsapp" />}
              >
                {ui.cta.whatsapp}
              </LinkButton>
            </div>
          </div>
          <FaqList items={FAQ.items} />
        </Container>
      </Section>

      <CtaCard
        lead={CTA.lead}
        muted={CTA.muted}
        description={CTA.description}
        image="/images/photos/students-group-outdoor.webp"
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
