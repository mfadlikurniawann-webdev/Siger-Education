import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { routes } from '@/routes'
import { CAPTURE_MODE } from '@siger/ui/config/capture'

const router = createBrowserRouter(routes)

export function Providers() {
  return (
    <MotionConfig reducedMotion={CAPTURE_MODE ? 'always' : 'user'}>
      <RouterProvider router={router} />
    </MotionConfig>
  )
}
