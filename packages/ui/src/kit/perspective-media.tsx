import { useRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { cn } from '@siger/ui/lib/utils'
import { Media } from './media'
import { useReducedMotion } from '@siger/ui/hooks/use-reduced-motion'

type PerspectiveMediaProps = {
  src?: string
  alt?: string
  /** Sudut miring desain dalam derajat, dicapai saat elemen berada di tengah layar. */
  rotateX?: number
  rotateY?: number
  className?: string
  imageClassName?: string
  /** Isi tambahan di atas foto, misalnya panel atau grafik. */
  children?: ReactNode
  /** Geser fase gerak dalam milidetik dipetakan ke jarak gulir, untuk kolase berlapis. */
  delay?: number
  /** Matikan reaksi miring terhadap kursor, misalnya untuk kartu di dalam galeri. */
  interactive?: boolean
  rounded?: string
}

const SPRING = { stiffness: 110, damping: 26, mass: 0.7 }

/**
 * Foto atau panel yang berdiri miring di ruang 3D dan bergerak mengikuti gulir: masuk dari sudut
 * curam dan agak jauh, mendarat di sudut desain saat di tengah layar, lalu sedikit berbalik saat
 * keluar. Semua nilai melewati pegas supaya geraknya lembut, dan kursor menambah miring halus.
 */
export function PerspectiveMedia({
  src,
  alt = '',
  rotateX = 0,
  rotateY = 0,
  className,
  imageClassName,
  children,
  delay = 0,
  interactive = true,
  rounded = 'rounded-xl',
}: PerspectiveMediaProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const progress = scrollYProgress
  const lag = delay / 4000
  const mid = 0.5 + lag

  const dirY = rotateY === 0 ? 1 : Math.sign(rotateY)
  const sceneRotateY = useTransform(
    progress,
    [0, mid, 1],
    reduced ? [rotateY, rotateY, rotateY] : [rotateY + dirY * 22, rotateY, rotateY - dirY * 6],
  )
  const sceneRotateX = useTransform(
    progress,
    [0, mid, 1],
    reduced ? [rotateX, rotateX, rotateX] : [rotateX + 16, rotateX, rotateX - 6],
  )
  const z = useTransform(progress, [0, mid, 1], reduced ? [0, 0, 0] : [-220, 0, -60])
  const y = useTransform(progress, [0, 1], reduced ? [0, 0] : [90, -70])
  const opacity = useTransform(progress, [0, 0.18 + lag], reduced ? [1, 1] : [0, 1])
  const imageScale = useTransform(progress, [0, 1], reduced ? [1, 1] : [1.22, 1.02])

  const tiltX = useSpring(useMotionValue(0), SPRING)
  const tiltY = useSpring(useMotionValue(0), SPRING)
  const finalX = useTransform(() => sceneRotateX.get() + tiltX.get())
  const finalY = useTransform(() => sceneRotateY.get() + tiltY.get())

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || reduced || e.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    tiltX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 8)
    tiltY.set(((e.clientX - rect.left) / rect.width - 0.5) * 10)
  }
  const onLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <div
      ref={ref}
      className={cn('[perspective:1100px]', className)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div
        className={cn(
          'relative h-full w-full overflow-hidden bg-surface-sunken shadow-media will-change-transform [transform-style:preserve-3d]',
          rounded,
        )}
        style={{ rotateX: finalX, rotateY: finalY, z, y, opacity }}
      >
        {src ? (
          <Media
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            style={{ scale: imageScale }}
            className={cn('h-full w-full object-cover', imageClassName)}
          />
        ) : null}
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0)_40%)]"
        />
      </motion.div>
    </div>
  )
}
