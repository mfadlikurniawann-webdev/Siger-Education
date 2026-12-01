import { Suspense, useEffect, useRef, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { scrollToTarget, startSmoothScroll, stopSmoothScroll } from '@siger/ui/lib/smooth-scroll'
import { useReducedMotion } from '@siger/ui/hooks/use-reduced-motion'
import { CAPTURE_MODE } from '@siger/ui/config/capture'
import { useUi } from '@/shared/i18n/ui'
import { EASE_OUT } from '@siger/ui/kit/reveal'
import { Navbar } from './navbar'
import { Footer } from './footer'

/** Membekukan halaman yang sedang keluar supaya animasi keluarnya tetap memakai isi lama. */
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}

/**
 * Rangka seluruh halaman publik. Pindah halaman memakai AnimatePresence: halaman lama memudar
 * naik, gulir kembali ke atas saat layar kosong, lalu halaman baru memudar masuk, sehingga tidak
 * ada lompatan gulir yang terlihat.
 */
export function SiteShell() {
  const { pathname, hash } = useLocation()
  const reduced = useReducedMotion()
  const ui = useUi()
  const hashRef = useRef(hash)
  const lastPath = useRef(pathname)

  useEffect(() => {
    if (reduced) return
    startSmoothScroll()
    return () => stopSmoothScroll()
  }, [reduced])

  useEffect(() => {
    hashRef.current = hash
    // Jangkar di halaman yang sama langsung digulir; jangkar halaman lain menunggu animasi masuk.
    if (hash && lastPath.current === pathname) {
      const timer = window.setTimeout(() => scrollToTarget(hash), 60)
      return () => window.clearTimeout(timer)
    }
    lastPath.current = pathname
  }, [pathname, hash])

  const afterExit = () => {
    scrollToTarget(0, true)
    const target = hashRef.current
    if (target) window.setTimeout(() => scrollToTarget(target), 450)
  }

  return (
    <>
      <a
        href="#isi"
        className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-brand-fill px-4 py-2 text-sm font-semibold text-on-media transition-transform focus:translate-y-0"
      >
        {ui.skip}
      </a>
      <Navbar />
      <AnimatePresence mode="wait" initial={false} onExitComplete={afterExit}>
        <motion.div
          key={pathname}
          initial={CAPTURE_MODE ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } }}
          exit={{ opacity: 0, y: -10, transition: { duration: 0.16, ease: [0.4, 0, 1, 1] } }}
        >
          <main id="isi">
            <Suspense fallback={<div className="min-h-[100svh]" />}>
              <FrozenOutlet />
            </Suspense>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </>
  )
}
