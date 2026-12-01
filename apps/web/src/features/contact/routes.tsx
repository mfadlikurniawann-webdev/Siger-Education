import type { RouteObject } from 'react-router-dom'
import { pageTitle } from '@/shared/config/route-meta'
import { lazyPage } from '@siger/ui/lib/lazy-page'

const ContactPage = lazyPage(() => import('./index'), 'ContactPage')

export const contactRoutes: RouteObject[] = [
  { path: 'kontak', ...pageTitle('Kontak'), element: <ContactPage /> },
]
