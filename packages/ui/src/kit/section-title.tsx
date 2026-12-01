import { cn } from '@siger/ui/lib/utils'
import { Reveal, RevealTrigger, RevealWords } from './reveal'

type SectionTitleProps = {
  /** Potongan judul berwarna penuh. */
  lead: string
  /** Potongan judul berwarna redup yang menyambung di baris yang sama. */
  muted?: string
  /** Letakkan potongan redup di depan, seperti "Dipercaya oleh para mitra". */
  mutedFirst?: boolean
  /** Satu kalimat di bawah judul, supaya judul tidak berdiri kosong. */
  description?: string
  align?: 'left' | 'center'
  tone?: 'default' | 'media'
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  size?: 'md' | 'lg'
  className?: string
  delay?: number
}

/** CP / Section Header: judul dua warna 48 px beserta satu kalimat deskripsi 18 px. */
export function SectionTitle({
  lead,
  muted,
  mutedFirst = false,
  description,
  align = 'left',
  tone = 'default',
  as = 'h2',
  size = 'lg',
  className,
  delay = 0,
}: SectionTitleProps) {
  const strong = tone === 'media' ? 'text-on-media' : 'text-title'
  const soft = tone === 'media' ? 'text-on-media-accent' : 'text-title-muted'
  const first = mutedFirst && muted ? muted : lead
  const second = mutedFirst ? lead : muted
  const firstWords = first.split(' ').length

  return (
    <div
      className={cn(
        'flex max-w-3xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <RevealTrigger
        as={as}
        delay={delay}
        className={cn(
          'font-bold tracking-[-0.02em]',
          size === 'lg'
            ? 'text-[clamp(1.65rem,1.2rem+2.2vw,3rem)] leading-[1.17]'
            : 'text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] leading-[1.2]',
        )}
      >
        <RevealWords text={first} className={mutedFirst ? soft : strong} />
        {second ? (
          <>
            {' '}
            <RevealWords
              text={second}
              startIndex={firstWords}
              className={mutedFirst ? strong : soft}
            />
          </>
        ) : null}
      </RevealTrigger>
      {description ? (
        <Reveal
          effect="blur"
          as="p"
          delay={delay + 260}
          y={16}
          className={cn(
            'max-w-xl text-base leading-relaxed md:text-lg',
            tone === 'media' ? 'text-on-media' : 'text-ink-secondary',
          )}
        >
          {description}
        </Reveal>
      ) : null}
    </div>
  )
}
