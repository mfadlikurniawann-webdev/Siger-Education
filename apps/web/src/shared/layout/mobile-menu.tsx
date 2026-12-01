import { MailGlyph, WhatsAppIcon } from '@siger/ui/ui/brand-icons'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Dialog } from '@base-ui/react/dialog'
import { ArrowUpRight, X } from 'lucide-react'
import { NAV, SITE, whatsappUrl } from '@/shared/config/site'
import { pauseSmoothScroll } from '@siger/ui/lib/smooth-scroll'
import { cn } from '@siger/ui/lib/utils'
import { useUi } from '@/shared/i18n/ui'
import { LanguageSwitch, ThemeToggle } from './navbar'

const LINKS = [{ to: '/', label: 'Beranda' }, ...NAV]

/** Menu layar penuh untuk layar sempit; tautan besar yang muncul bertahap. */
export function MobileMenu({ onMedia = false }: { onMedia?: boolean }) {
  const [open, setOpen] = useState(false)
  const ui = useUi()

  const change = (next: boolean) => {
    setOpen(next)
    pauseSmoothScroll(next)
  }

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Trigger
        aria-label={ui.openMenu}
        className={cn(
          'grid size-11 place-items-center rounded-full transition-colors duration-500 lg:hidden',
          onMedia
            ? 'border border-on-media/40 bg-on-media/10 text-on-media backdrop-blur-md'
            : 'bg-brand-fill text-on-media',
        )}
      >
        <span aria-hidden="true" className="flex w-4.5 flex-col gap-[5px]">
          <span className="h-0.5 w-full rounded-full bg-current" />
          <span className="h-0.5 w-2/3 rounded-full bg-current" />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="group/menu fixed inset-0 z-[70] flex flex-col bg-canvas px-5 pt-[calc(env(safe-area-inset-top)+16px)] pb-[calc(env(safe-area-inset-bottom)+20px)] transition-[opacity,clip-path] duration-500 ease-out-soft outline-none [clip-path:inset(0_0_0_0_round_0px)] data-[ending-style]:opacity-0 data-[ending-style]:[clip-path:inset(0_0_100%_0_round_32px)] data-[starting-style]:[clip-path:inset(0_0_100%_0_round_32px)] sm:px-8">
          <div className="flex items-center justify-between py-2">
            <Dialog.Title className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">
              {ui.menu}
            </Dialog.Title>
            <Dialog.Close
              aria-label={ui.closeMenu}
              className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink"
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>

          <nav aria-label={ui.mainNav} className="mt-6 flex-1">
            <ul className="flex flex-col">
              {LINKS.map((item, i) => (
                <li
                  key={item.to}
                  className="translate-y-6 opacity-0 transition-[transform,opacity] duration-500 ease-out-soft group-data-[open]/menu:translate-y-0 group-data-[open]/menu:opacity-100"
                  style={{ transitionDelay: `${120 + i * 60}ms` }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => change(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-14 items-center justify-between border-b border-line py-3 text-[28px] font-bold tracking-tight',
                        isActive ? 'text-brand' : 'text-title',
                      )
                    }
                  >
                    {ui.nav[item.to] ?? item.label}
                    <ArrowUpRight aria-hidden="true" className="size-5 text-ink-muted" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mb-4 flex items-center gap-2">
            <LanguageSwitch onMedia={false} />
            <ThemeToggle onMedia={false} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={whatsappUrl(ui.whatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center gap-3 rounded-md bg-brand-fill px-4 text-sm font-semibold text-on-media"
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex min-h-14 items-center gap-3 rounded-md border border-line bg-surface px-4 text-sm font-semibold text-ink"
            >
              <MailGlyph className="size-5" />
              Email
            </a>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
