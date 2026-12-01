import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { cn } from '@siger/ui/lib/utils'
import { useReducedMotion } from '@siger/ui/hooks/use-reduced-motion'

const SPRING = { stiffness: 220, damping: 22, mass: 0.6 }

/**
 * Kartu yang miring mengikuti kursor dalam ruang 3D, terangkat sedikit, dan memantulkan kilau
 * cahaya di titik kursor. Di layar sentuh dan saat gerak dikurangi ia diam seperti kartu biasa.
 */
export function TiltCard({
  children,
  className,
  strength = 8,
}: {
  children: ReactNode
  className?: string
  /** Sudut miring maksimum dalam derajat. */
  strength?: number
}) {
  const reduced = useReducedMotion()
  const rotateX = useSpring(0, SPRING)
  const rotateY = useSpring(0, SPRING)
  const lift = useSpring(0, SPRING)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)
  const glareOpacity = useSpring(0, SPRING)
  const glare = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.16), transparent 45%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rotateX.set((0.5 - py) * strength)
    rotateY.set((px - 0.5) * strength)
    lift.set(-6)
    glareX.set(px * 100)
    glareY.set(py * 100)
    glareOpacity.set(1)
  }
  const onLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    lift.set(0)
    glareOpacity.set(0)
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, y: lift, transformPerspective: 900 }}
      className={cn('relative h-full will-change-transform', className)}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ backgroundImage: glare, opacity: glareOpacity }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
      />
    </motion.div>
  )
}
