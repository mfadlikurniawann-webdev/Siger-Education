import type { RouteObject } from 'react-router-dom'
import { pageTitle } from '@/shared/config/route-meta'
import { lazyPage } from '@siger/ui/lib/lazy-page'

const DestinationsPage = lazyPage(() => import('./index'), 'DestinationsPage')

export const destinationsRoutes: RouteObject[] = [
  { path: 'destinasi', ...pageTitle('Destinasi'), element: <DestinationsPage /> },
]
