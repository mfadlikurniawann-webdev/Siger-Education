import type { RouteObject } from 'react-router-dom'
import { pageTitle } from '@/shared/config/route-meta'
import { RootLayout } from './root-layout'
import { NotFoundPage } from './not-found'
import { RouteErrorPage } from './route-error'
import { homeRoutes } from '@/features/home/routes'
import { aboutRoutes } from '@/features/about/routes'
import { servicesRoutes } from '@/features/services/routes'
import { destinationsRoutes } from '@/features/destinations/routes'
import { contactRoutes } from '@/features/contact/routes'

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      ...homeRoutes,
      ...aboutRoutes,
      ...servicesRoutes,
      ...destinationsRoutes,
      ...contactRoutes,
      { path: '*', ...pageTitle('Halaman tidak ditemukan'), element: <NotFoundPage /> },
    ],
  },
]
