import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { cn } from '@siger/ui/lib/utils'
import { useReducedMotion } from '@siger/ui/hooks/use-reduced-motion'
import { Container } from './section'
import { EASE_OUT, Reveal, RevealTrigger } from './reveal'
import { HeroTitle } from './hero-title'
import { Media } from './media'

type PageHeroProps = {
  image: string
  imageAlt?: string
  /** Baris dipisah \n, kata sorotan dibungkus *...*. */
  title: string
  description: string
  actions?: ReactNode
  /** Isi di atas judul, misalnya label kecil halaman. */
  above?: ReactNode
  /** Isi di bawah tombol, misalnya deret angka di Beranda. */
  below?: ReactNode
  titleSize?: 'xl' | 'lg'
  imagePosition?: string
  /** Beranda setinggi layar penuh; halaman dalam sedikit lebih pendek. */
  height?: 'full' | 'page'
}

/**
 * Hero setinggi layar. Foto mekar dari kartu membulat menjadi layar penuh, judul naik per kata.
 * Saat digulir, foto turun lebih pelan dan isi hero memudar.
 */
export function PageHero({
  image,
  imageAlt = '',
  title,
  description,
  actions,
  above,
  below,
  titleSize = 'xl',
  imagePosition = 'center',
  height = 'page',
}: PageHeroProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -100])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <header
      ref={ref}
      data-nav-media=""
      className={cn(
        'relative isolate flex items-end overflow-hidden bg-canvas',
        height === 'full' ? 'min-h-[100svh]' : 'min-h-[72svh] lg:min-h-[86svh]',
      )}
    >
      <motion.div
        className="absolute inset-0 -z-10 overflow-hidden bg-brand-strong"
        initial={reduced ? false : { clipPath: 'inset(10% 6% 10% 6% round 40px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.div className="absolute inset-x-0 -top-[2%] -bottom-[22%]" style={{ y: imageY }}>
          <Media
            src={image}
            alt={imageAlt}
            eager
            fetchPriority="high"
            initial={reduced ? false : { scale: 1.12 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 1.1, ease: EASE_OUT }}
            className="h-full w-full object-cover"
            style={{ objectPosition: imagePosition }}
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(var(--scrim-rgb),0.78)_0%,rgba(var(--scrim-rgb),0.42)_55%,rgba(var(--scrim-rgb),0.18)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,rgba(var(--scrim-rgb),0.7)_0%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(var(--scrim-rgb),0.5)_0%,transparent_100%)]"
        />
        <div aria-hidden="true" className="media-tint pointer-events-none absolute inset-0" />
      </motion.div>

      <Container narrow className="pt-32 pb-12 lg:pt-40 lg:pb-24">
        <motion.div
          className="flex max-w-[780px] flex-col gap-6"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          {above ? (
            <Reveal y={12} delay={400}>
              {above}
            </Reveal>
          ) : null}
          <RevealTrigger
            as="h1"
            delay={450}
            className={cn(
              'font-bold text-on-media',
              titleSize === 'xl'
                ? 'text-[clamp(2.2rem,1.4rem+4vw,4.75rem)] leading-[1.06] tracking-[-0.03em]'
                : 'text-[clamp(1.9rem,1.3rem+2.8vw,3.5rem)] leading-[1.1] tracking-[-0.025em]',
            )}
          >
            <HeroTitle title={title} />
          </RevealTrigger>
          <Reveal
            effect="blur"
            as="p"
            delay={700}
            y={16}
            className="max-w-[560px] text-base leading-relaxed text-on-media/85 md:text-lg"
          >
            {description}
          </Reveal>
          {actions ? (
            <Reveal delay={850} y={16} className="mt-2 flex flex-wrap gap-3">
              {actions}
            </Reveal>
          ) : null}
          {below ? (
            <Reveal delay={1000} y={16} className="mt-4">
              {below}
            </Reveal>
          ) : null}
        </motion.div>
      </Container>
    </header>
  )
}
