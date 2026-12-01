import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { CONTACT_PATH, NAV } from '@/shared/config/site'
import { LinkButton } from '@siger/ui/kit/link-button'
import { LANGS, setLang, setTheme, useLang, useTheme } from '@siger/ui/i18n/prefs'
import { useUi } from '@/shared/i18n/ui'
import { cn } from '@siger/ui/lib/utils'
import { Logo } from './logo'
import { MobileMenu } from './mobile-menu'

/** Pilihan bahasa ID dan EN dengan pil aktif yang meluncur. */
export function LanguageSwitch({ onMedia }: { onMedia: boolean }) {
  const lang = useLang()
  const ui = useUi()
  return (
    <div
      role="radiogroup"
      aria-label={ui.language}
      className={cn(
        'flex h-8 items-center gap-0.5 rounded-full border p-0.5 text-[13px] font-medium transition-colors duration-500',
        onMedia ? 'border-on-media/30' : 'border-line',
      )}
    >
      {LANGS.map((l) => (
        <button
          key={l.key}
          type="button"
          role="radio"
          aria-checked={lang === l.key}
          onClick={() => setLang(l.key)}
          className={cn(
            'relative grid h-full place-items-center rounded-full px-2.5 transition-colors duration-300',
            lang === l.key
              ? onMedia
                ? 'text-brand-strong'
                : 'text-on-media'
              : onMedia
                ? 'text-on-media/70 hover:text-on-media'
                : 'text-ink-muted hover:text-ink',
          )}
        >
          {lang === l.key ? (
            <motion.span
              layoutId={`lang-pill-${onMedia ? 'media' : 'plain'}`}
              aria-hidden="true"
              className={cn(
                'absolute inset-0 rounded-full',
                onMedia ? 'bg-on-media' : 'bg-brand-fill',
              )}
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          ) : null}
          <span className="relative">{l.label}</span>
        </button>
      ))}
    </div>
  )
}

/** Tombol tema terang dan gelap, ikonnya berputar saat berganti. */
export function ThemeToggle({ onMedia }: { onMedia: boolean }) {
  const theme = useTheme()
  const ui = useUi()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? ui.toLight : ui.toDark}
      title={dark ? ui.toLight : ui.toDark}
      className={cn(
        'grid size-8 place-items-center overflow-hidden rounded-full border transition-colors duration-500',
        onMedia
          ? 'border-on-media/30 text-on-media hover:bg-on-media/10'
          : 'border-line text-ink hover:bg-surface-subtle',
      )}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        className="grid place-items-center"
      >
        {dark ? (
          <Sun aria-hidden="true" className="size-4" />
        ) : (
          <Moon aria-hidden="true" className="size-4" />
        )}
      </motion.span>
    </button>
  )
}

/** Membaca apakah bagian halaman tepat di bawah navbar adalah foto (data-nav-media). */
function useOverMedia(headerRef: React.RefObject<HTMLElement | null>): boolean {
  const { pathname } = useLocation()
  const [onMedia, setOnMedia] = useState(true)

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const header = headerRef.current
      const probeY = header ? header.getBoundingClientRect().bottom - 24 : 48
      const under = document
        .elementsFromPoint(window.innerWidth / 2, probeY)
        .find((el) => !header?.contains(el))
      setOnMedia(Boolean(under?.closest('[data-nav-media]')))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    schedule()
    // Diperiksa ulang setelah transisi halaman selesai, sebab isi di bawah navbar berganti.
    const late = window.setTimeout(schedule, 900)
    // Halaman dimuat lazy: tinggi body berubah saat isinya tiba, jadi diperiksa ulang saat itu juga.
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(late)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [headerRef, pathname])

  return onMedia
}

/**
 * Status gulir navbar: sudah menggulir dari puncak, dan disembunyikan saat menggulir turun.
 * Navbar kembali begitu pengunjung menggulir naik sedikit saja.
 */
function useNavScroll() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    if (y < 120) setHidden(false)
    else if (y > prev + 4) setHidden(true)
    else if (y < prev - 4) setHidden(false)
  })
  return { scrolled, hidden }
}

/**
 * Navbar menempel. Di puncak halaman ia transparan menyatu dengan foto hero; setelah digulir ia
 * menjadi pil kaca gelap berblur supaya isi yang lewat di bawahnya tidak bertabrakan dengan menu,
 * dan menyingkir ke atas selama pengunjung menggulir turun.
 */
export function Navbar() {
  const ref = useRef<HTMLElement>(null)
  const onMedia = useOverMedia(ref)
  const { scrolled, hidden } = useNavScroll()
  const ui = useUi()

  return (
    <header
      ref={ref}
      className={cn(
        'fixed inset-x-0 top-0 z-50 px-3 pt-[calc(env(safe-area-inset-top)+12px)] transition-transform duration-500 ease-out-soft sm:px-6 lg:px-16 lg:pt-6',
        // Tetap muncul bila menu difokus lewat keyboard walau sedang menggulir turun.
        hidden && '-translate-y-[130%] focus-within:translate-y-0',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-[linear-gradient(180deg,rgba(var(--scrim-rgb),0.55)_0%,rgba(var(--scrim-rgb),0.18)_55%,transparent_100%)] transition-opacity duration-500',
          onMedia ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        className={cn(
          'mx-auto flex h-16 max-w-[1312px] items-center justify-between gap-6 rounded-full border pr-2 pl-5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 lg:pl-6',
          onMedia
            ? scrolled
              ? 'border-on-media/15 bg-[rgba(var(--scrim-rgb),0.42)] shadow-glass backdrop-blur-xl backdrop-saturate-150'
              : 'border-transparent bg-transparent'
            : 'border-line/70 bg-canvas/70 shadow-glass backdrop-blur-xl backdrop-saturate-150',
        )}
      >
        <div className="flex items-center gap-10">
          <Logo tone={onMedia ? 'white' : 'auto'} />
          <nav aria-label={ui.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'relative block py-2 text-sm font-semibold transition-colors duration-300',
                        onMedia
                          ? isActive
                            ? 'text-on-media'
                            : 'text-on-media/75 hover:text-on-media'
                          : isActive
                            ? 'text-brand'
                            : 'text-ink-secondary hover:text-ink',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {ui.nav[item.to] ?? item.label}
                        {isActive ? (
                          <motion.span
                            layoutId="nav-underline"
                            aria-hidden="true"
                            className={cn(
                              'absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full transition-colors duration-500',
                              onMedia ? 'bg-on-media' : 'bg-brand',
                            )}
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          />
                        ) : null}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <LanguageSwitch onMedia={onMedia} />
            <ThemeToggle onMedia={onMedia} />
          </div>
          <LinkButton to={CONTACT_PATH} icon="arrow" className="hidden h-11 lg:inline-flex">
            {ui.cta.consult}
          </LinkButton>
          <MobileMenu onMedia={onMedia} />
        </div>
      </div>
    </header>
  )
}
