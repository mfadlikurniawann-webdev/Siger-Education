import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react'
import { motion, useInView, type TargetAndTransition, type Variants } from 'motion/react'
import { CAPTURE_MODE } from '@siger/ui/config/capture'
import { scrollDirection } from '@siger/ui/lib/scroll-direction'

/** Kurva naik yang sama dengan situs referensi gerak pemilik. */
export const EASE_RISE = [0.2, 0.7, 0.2, 1] as const
export const EASE_OUT = [0.23, 1, 0.32, 1] as const
const EASE_EXIT = [0.4, 0, 0.6, 1] as const

/**
 * Batas pemicu. Tepi atas 11% kira-kira setinggi navbar: isi yang sudah lewat ke bawah navbar
 * dianggap keluar layar dan beranimasi pergi, supaya tidak bertumpuk di belakang menu.
 */
const VIEW_MARGIN = '-11% 0px -8% 0px'

type Tag = 'div' | 'li' | 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'ul' | 'ol' | 'section' | 'article'

/**
 * Ragam masuk supaya halaman tidak monoton: naik, menajam dari blur, membesar, meluncur dari kiri
 * atau kanan, dan terbuka seperti tirai.
 */
export type RevealEffect = 'rise' | 'blur' | 'zoom' | 'left' | 'right' | 'clip'

/**
 * Isi pernah tampil atau belum. Yang belum pernah tampil selalu masuk dari bawah; yang sudah, keluar
 * dan masuk lagi mengikuti arah gulir.
 */
function useReveal(ref: RefObject<Element | null>) {
  const inView = useInView(ref, { margin: VIEW_MARGIN })
  const seen = useRef(false)
  useEffect(() => {
    if (inView) seen.current = true
  }, [inView])
  return { shown: CAPTURE_MODE || inView, seen }
}

/** +1 berarti sisi bawah layar, -1 sisi atas: isi keluar ke arah gulir dan kembali dari arah itu. */
const sideOf = (seen: RefObject<boolean>) => (seen.current && scrollDirection() === 'down' ? -1 : 1)

type RevealCustom = {
  seen: RefObject<boolean>
  effect: RevealEffect
  y: number
  scale: number
  tilt: number
  fade: boolean
  delay: number
}

function hiddenFor(c: RevealCustom): TargetAndTransition {
  const side = sideOf(c.seen)
  const base: TargetAndTransition = {
    opacity: c.fade ? 0 : 1,
    transition: { duration: 0.35, ease: EASE_EXIT },
  }
  if (c.tilt) base.rotateX = side * c.tilt
  switch (c.effect) {
    case 'blur':
      return { ...base, y: side * c.y * 0.6, filter: 'blur(10px)' }
    case 'zoom':
      return { ...base, y: side * c.y * 0.5, scale: 0.9 }
    case 'left':
      return { ...base, x: -56, y: 0 }
    case 'right':
      return { ...base, x: 56, y: 0 }
    case 'clip':
      return {
        ...base,
        opacity: 1,
        clipPath: side > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
      }
    default:
      return { ...base, y: side * c.y, scale: c.scale }
  }
}

function shownFor(c: RevealCustom): TargetAndTransition {
  // Putaran ulang tidak menunggu jeda panjang urutan pertama.
  const delay = ((c.seen.current ? c.delay * 0.25 : c.delay) * 0.5) / 1000
  const target: TargetAndTransition = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: c.effect === 'clip' ? 0.8 : 0.65, ease: EASE_OUT, delay },
  }
  if (c.tilt) target.rotateX = 0
  // Filter dan clip dilepas setelah selesai supaya kaca di dalamnya tetap bisa memburamkan latar.
  if (c.effect === 'blur') {
    target.filter = 'blur(0px)'
    target.transitionEnd = { filter: 'none' }
  }
  if (c.effect === 'clip') {
    target.clipPath = 'inset(0% 0% 0% 0%)'
    target.transitionEnd = { clipPath: 'none' }
  }
  return target
}

const REVEAL: Variants = {
  hidden: (c: RevealCustom) => hiddenFor(c),
  shown: (c: RevealCustom) => shownFor(c),
}

type RevealProps = {
  children?: ReactNode
  as?: Tag
  className?: string
  /** Jeda dalam milidetik, dipakai untuk efek bertahap antar saudara. */
  delay?: number
  /** Jarak geser awal dalam piksel. */
  y?: number
  scale?: number
  /** Matikan pudar untuk isi berkaca: induk yang memudar mematikan blur kaca di dalamnya. */
  fade?: boolean
  style?: CSSProperties
  id?: string
  /** Sudut miring 3D awal dalam derajat; isi berdiri tegak saat selesai masuk. */
  tilt?: number
  effect?: RevealEffect
}

/**
 * Membungkus isi supaya masuk saat terlihat dan keluar saat meninggalkan layar, ke dua arah gulir:
 * dari bawah saat menggulir turun, dari atas saat menggulir naik.
 */
export function Reveal({
  children,
  as = 'div',
  className,
  delay = 0,
  y = 18,
  scale = 1,
  fade = true,
  style,
  id,
  tilt = 0,
  effect = 'rise',
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const { shown, seen } = useReveal(ref)
  const Comp = motion[as]
  return (
    <Comp
      ref={ref as never}
      id={id}
      className={className}
      style={tilt ? { transformPerspective: 1000, ...style } : style}
      variants={REVEAL}
      custom={{ seen, effect, y, scale, tilt, fade, delay }}
      initial={CAPTURE_MODE ? false : 'hidden'}
      animate={shown ? 'shown' : 'hidden'}
    >
      {children}
    </Comp>
  )
}

type TriggerContext = { base: number; seen: RefObject<boolean> }
const NEVER_SEEN: RefObject<boolean> = { current: false }
const Trigger = createContext<TriggerContext>({ base: 0, seen: NEVER_SEEN })

type WordCustom = TriggerContext & { i: number }

const WORD: Variants = {
  // Jarak 140% dan pudar memastikan kata benar-benar lewat batas klip topeng (overflow-clip-margin
  // 0.2em); dengan 110% sisa bawah huruf tertinggal sebagai garis putus-putus saat kata keluar ke atas.
  hidden: (c: WordCustom) => ({
    y: sideOf(c.seen) > 0 ? '140%' : '-140%',
    opacity: 0,
    transition: { duration: 0.3, ease: EASE_EXIT },
  }),
  shown: (c: WordCustom) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: EASE_OUT,
      delay: (c.seen.current ? 0 : c.base) + c.i * 0.025,
    },
  }),
}

/** Teks yang naik per kata dari balik topeng; pembaca layar tetap membacanya utuh. */
export function RevealWords({
  text,
  className,
  startIndex = 0,
  shine = false,
}: {
  text: string
  className?: string
  /** Nomor kata pertama, supaya potongan kedua judul dua warna melanjutkan urutan jedanya. */
  startIndex?: number
  /** Kilau tipis yang menyapu kata demi kata secara berkala; hanya untuk judul hero. */
  shine?: boolean
}) {
  const trigger = useContext(Trigger)
  const words = text.split(' ')
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="word-mask">
              <motion.span
                className={shine ? 'title-shine inline-block' : 'inline-block'}
                data-text={shine ? word : undefined}
                style={shine ? ({ '--i': i + startIndex } as CSSProperties) : undefined}
                variants={WORD}
                custom={{ ...trigger, i: i + startIndex }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </span>
  )
}

/**
 * Wadah yang memicu RevealWords di dalamnya setiap kali masuk layar, tanpa memudarkan wadahnya
 * sendiri. Kata keluar lewat atas saat digulir turun dan kembali dari atas saat digulir naik.
 */
export function RevealTrigger({
  as = 'div',
  className,
  children,
  delay = 0,
}: {
  as?: Tag
  className?: string
  children: ReactNode
  delay?: number
}) {
  const ref = useRef<HTMLElement>(null)
  const { shown, seen } = useReveal(ref)
  const Comp = motion[as]
  return (
    <Trigger.Provider value={{ base: (delay * 0.5) / 1000, seen }}>
      <Comp
        ref={ref as never}
        className={className}
        initial={CAPTURE_MODE ? 'shown' : 'hidden'}
        animate={shown ? 'shown' : 'hidden'}
      >
        {children}
      </Comp>
    </Trigger.Provider>
  )
}
