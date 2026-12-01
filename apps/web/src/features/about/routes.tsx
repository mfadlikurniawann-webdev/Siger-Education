import type { RouteObject } from 'react-router-dom'
import { pageTitle } from '@/shared/config/route-meta'
import { lazyPage } from '@siger/ui/lib/lazy-page'

const AboutPage = lazyPage(() => import('./index'), 'AboutPage')

export const aboutRoutes: RouteObject[] = [
  { path: 'tentang-kami', ...pageTitle('Tentang Kami'), element: <AboutPage /> },
]
