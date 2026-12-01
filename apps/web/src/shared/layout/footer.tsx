import { Link } from 'react-router-dom'
import { MailGlyph, PinGlyph, WhatsAppIcon } from '@siger/ui/ui/brand-icons'
import { Container } from '@siger/ui/kit/section'
import { Reveal } from '@siger/ui/kit/reveal'
import { cn } from '@siger/ui/lib/utils'
import { NAV, SITE, whatsappUrl } from '@/shared/config/site'
import { useUi } from '@/shared/i18n/ui'
import { Logo } from './logo'

const iconClass = 'size-4 shrink-0 text-on-media-accent'

const linkClass =
  'inline-flex min-h-9 items-center text-sm text-on-media/80 transition-colors duration-300 hover:text-on-media'

const headingClass = 'text-xs font-semibold tracking-[0.14em] text-on-media-accent uppercase'

/**
 * Footer indigo tua, warna kanan logo, dengan pendar oranye dari sudut kiri seperti sisi kiri logo.
 * Wordmark besar di dasar menutup halaman.
 */
export function Footer() {
  const year = new Date().getFullYear()
  const ui = useUi()
  return (
    <footer
      data-nav-media=""
      className="relative isolate overflow-hidden bg-brand-strong pt-20 text-on-media lg:pt-28"
    >
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand-mark)_30%,transparent),transparent_65%)]"
      />
      <Container>
        <Reveal effect="rise" y={32}>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
            <div className="flex flex-col gap-5">
              <Logo tone="white" />
              <p className="max-w-[360px] text-sm leading-relaxed text-on-media/70">{ui.tagline}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[auto_auto_1fr] sm:gap-12">
              <nav aria-label={ui.footerExplore} className="flex flex-col gap-3">
                <p className={headingClass}>{ui.footerExplore}</p>
                <ul className="flex flex-col">
                  {NAV.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className={linkClass}>
                        {ui.nav[item.to] ?? item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label={ui.footerServices} className="flex flex-col gap-3">
                <p className={headingClass}>{ui.footerServices}</p>
                <ul className="flex flex-col">
                  {ui.serviceLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
                <p className={headingClass}>{ui.footerContact}</p>
                <ul className="flex flex-col">
                  <li>
                    <a
                      href={whatsappUrl(ui.whatsappGreeting)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${SITE.phoneDisplay}`}
                      className={cn(linkClass, 'gap-2.5')}
                    >
                      <WhatsAppIcon className={iconClass} />
                      {SITE.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${SITE.email}`} className={cn(linkClass, 'gap-2.5')}>
                      <MailGlyph className={iconClass} />
                      {SITE.email}
                    </a>
                  </li>
                  <li className="flex min-h-9 items-center gap-2.5 text-sm text-on-media/80">
                    <PinGlyph className={iconClass} />
                    {SITE.city}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-3 border-t border-on-media/12 py-6 text-xs text-on-media/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.legalName}. {ui.rights}
          </p>
        </div>
      </Container>
      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[0.22em] text-center text-[clamp(4rem,15vw,15rem)] leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-on-media/[0.06] select-none"
      >
        Siger Education
      </p>
    </footer>
  )
}
