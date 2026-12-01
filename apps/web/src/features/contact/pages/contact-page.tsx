import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '@siger/ui/kit/page-hero'
import { Container, Section } from '@siger/ui/kit/section'
import { SectionTitle } from '@siger/ui/kit/section-title'
import { Reveal } from '@siger/ui/kit/reveal'
import { MailGlyph, PinGlyph, WhatsAppIcon } from '@siger/ui/ui/brand-icons'
import { SITE, whatsappUrl } from '@/shared/config/site'
import { useUi } from '@/shared/i18n/ui'
import { ConsultForm } from '../components/consult-form'
import { useCopy } from '../copy'

export function ContactPage() {
  const { DIRECT, HERO } = useCopy()
  const ui = useUi()
  // Label hanya untuk pembaca layar; glif sudah menunjukkan jenis tiap baris.
  const ROWS = [
    { icon: MailGlyph, label: DIRECT.email, value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: PinGlyph, label: DIRECT.office, value: SITE.city },
  ]
  return (
    <>
      <PageHero
        image="/images/photos/study-desk-notes.webp"
        imageAlt={HERO.imageAlt}
        title={HERO.title}
        description={HERO.description}
        titleSize="lg"
      />
      <Section className="lg:pt-24">
        <Container narrow>
          <div className="grid gap-12 lg:grid-cols-[380px_1fr] lg:gap-14">
            <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start lg:pt-2">
              <SectionTitle
                lead={DIRECT.lead}
                muted={DIRECT.muted}
                description={DIRECT.description}
                size="md"
              />
              <Reveal effect="zoom" delay={200}>
                <a
                  href={whatsappUrl(ui.whatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${DIRECT.whatsappTitle} ${SITE.phoneDisplay}`}
                  className="group flex h-14 items-center gap-3 rounded-full bg-brand-fill pr-5 pl-2 text-on-media shadow-e1 transition-[background-color,box-shadow] duration-300 ease-out-soft hover:bg-brand-fill-hover hover:shadow-e2"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-on-media text-brand-fill">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <span className="flex-1 text-base font-semibold tabular-nums">
                    {SITE.phoneDisplay}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </Reveal>
              <ul className="flex flex-col">
                {ROWS.map((row, i) => {
                  const content = (
                    <>
                      <row.icon className="mt-[3px] size-[18px] text-brand" />
                      <span className="text-base leading-relaxed text-ink">
                        <span className="sr-only">{row.label}: </span>
                        {row.value}
                      </span>
                    </>
                  )
                  return (
                    <Reveal
                      effect="left"
                      as="li"
                      key={row.label}
                      delay={260 + i * 70}
                      y={14}
                      className="border-b border-line last:border-b-0"
                    >
                      {row.href ? (
                        <a
                          href={row.href}
                          className="grid grid-cols-[18px_1fr] gap-3.5 py-4 transition-colors hover:text-brand"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="grid grid-cols-[18px_1fr] gap-3.5 py-4">{content}</div>
                      )}
                    </Reveal>
                  )
                })}
              </ul>
            </div>
            <Reveal effect="right" delay={120} y={40}>
              <ConsultForm />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
