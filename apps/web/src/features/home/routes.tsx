import type { RouteObject } from 'react-router-dom'
import { lazyPage } from '@siger/ui/lib/lazy-page'

const HomePage = lazyPage(() => import('./index'), 'HomePage')

export const homeRoutes: RouteObject[] = [{ index: true, element: <HomePage /> }]
