import { useEffect } from 'react'
import { useLocation, useMatches } from 'react-router-dom'
import { documentTitle } from '@/shared/config/route-meta'
import { SiteShell } from '@/shared/layout/site-shell'
import { useUi } from '@/shared/i18n/ui'

type TitleHandle = { title?: string }

/** Akar seluruh rute: menyetel judul tab dari match terdalam lalu merender rangka situs. */
export function RootLayout() {
  const matches = useMatches()
  const title = [...matches].reverse().find((m) => (m.handle as TitleHandle | undefined)?.title)
    ?.handle as TitleHandle | undefined

  const { pathname } = useLocation()
  const ui = useUi()
  // Judul halaman utama mengikuti bahasa aktif; rute lain memakai judul dari tabel rutenya.
  const localized = pathname === '/' ? undefined : (ui.nav[pathname] ?? title?.title)

  useEffect(() => {
    document.title = documentTitle(localized)
  }, [localized])

  return <SiteShell />
}
