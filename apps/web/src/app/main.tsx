import '@fontsource-variable/plus-jakarta-sans'
import '@/shared/styles/globals.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Providers } from './providers'
import { CAPTURE_MODE } from '@siger/ui/config/capture'
import { scrollDirection } from '@siger/ui/lib/scroll-direction'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// Arah gulir mulai dicatat sejak awal supaya reveal pertama sudah tahu arahnya.
scrollDirection()

// Mode capture memuat semua gambar sekaligus supaya rekaman halaman penuh tidak berlubang.
if (CAPTURE_MODE) {
  const eager = (root: ParentNode) =>
    root
      .querySelectorAll('img[loading="lazy"]')
      .forEach((img) => img.setAttribute('loading', 'eager'))
  new MutationObserver(() => eager(document)).observe(document.documentElement, {
    childList: true,
    subtree: true,
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers />
  </StrictMode>,
)

// Halaman lain dimuat diam-diam setelah halaman pertama tampil, supaya pindah halaman tidak menunggu.
const prefetchPages = () => {
  void import('@/features/home')
  void import('@/features/about')
  void import('@/features/services')
  void import('@/features/destinations')
  void import('@/features/contact')
}
window.setTimeout(prefetchPages, 1500)
