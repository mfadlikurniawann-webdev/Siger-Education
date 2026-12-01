import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useReducedMotion } from '@siger/ui/hooks/use-reduced-motion'
import { Container, Section } from './section'
import { SectionTitle } from './section-title'
import { Reveal } from './reveal'
import { Media } from './media'

type CtaCardProps = {
  lead: string
  muted: string
  description: string
  image: string
  imageAlt?: string
  actions: ReactNode
}

/**
 * Section ajakan: kartu oranye muda radius 32 dengan judul dan tombol di kiri, foto di kanan.
 * Kartunya membesar pelan saat digulir masuk dan fotonya bergeser lebih lambat dari kartu.
 */
export function CtaCard({ lead, muted, description, image, imageAlt = '', actions }: CtaCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const reduced = useReducedMotion()
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.92, 1])
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-12%', '0%'])

  return (
    <Section spacing="compact" className="pb-16 lg:pb-24">
      <Container>
        <motion.div
          ref={ref}
          style={{ scale }}
          className="grid items-center gap-8 overflow-hidden rounded-xl border border-brand-soft bg-brand-tint p-4 shadow-e2 lg:grid-cols-[1fr_440px] lg:gap-12"
        >
          <div className="flex flex-col gap-8 px-3 py-6 sm:px-8 lg:py-10 lg:pl-14">
            <SectionTitle lead={lead} muted={muted} description={description} />
            <Reveal delay={320} className="flex flex-wrap gap-3">
              {actions}
            </Reveal>
          </div>
          <div className="relative h-48 overflow-hidden rounded-lg sm:h-80 lg:h-[360px]">
            <Media
              src={image}
              alt={imageAlt}
              style={{ y: imageY, scale: 1.2 }}
              className="h-full w-full object-cover"
            />
            <div aria-hidden="true" className="media-tint pointer-events-none absolute inset-0" />
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
