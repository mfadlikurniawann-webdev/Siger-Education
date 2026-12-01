import { useState } from 'react'
import { motion, type HTMLMotionProps } from 'motion/react'
import { cn } from '@siger/ui/lib/utils'

type MediaProps = Omit<HTMLMotionProps<'img'>, 'src' | 'ref'> & {
  src: string
  alt?: string
  /** Muat segera, dipakai untuk hero di atas lipatan. */
  eager?: boolean
}

/**
 * Foto dengan satu antarmuka untuk seluruh situs. Bila berkas gagal dimuat, yang tampil bidang
 * bergradasi warna brand, bukan ikon gambar rusak.
 */
export function Media({ src, alt = '', eager = false, className, ...rest }: MediaProps) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn(
          'block bg-[linear-gradient(135deg,var(--brand-strong),var(--brand-mark))]',
          className,
        )}
      />
    )
  }
  return (
    <motion.img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
