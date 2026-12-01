import type { RouteObject } from 'react-router-dom'
import { pageTitle } from '@/shared/config/route-meta'
import { lazyPage } from '@siger/ui/lib/lazy-page'

const ServicesPage = lazyPage(() => import('./index'), 'ServicesPage')

export const servicesRoutes: RouteObject[] = [
  { path: 'layanan', ...pageTitle('Layanan'), element: <ServicesPage /> },
]
