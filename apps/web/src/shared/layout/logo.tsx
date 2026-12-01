import { Link } from 'react-router-dom'
import { MEDIA, SITE } from '@/shared/config/site'
import { cn } from '@siger/ui/lib/utils'
import { useUi } from '@/shared/i18n/ui'

/**
 * Lambang Siger beserta wordmark. Versi warna di latar terang, versi putih di atas foto; keduanya
 * ditumpuk dan disilangkan supaya pergantiannya halus saat navbar keluar dari hero.
 */
export function Logo({
  tone = 'auto',
  className,
}: {
  /** auto mengikuti tema: wordmark terang di tema gelap, lambang tetap berwarna. */
  tone?: 'auto' | 'white'
  className?: string
}) {
  const ui = useUi()
  const white = tone === 'white'
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, ${ui.home}`}
      className={cn('flex shrink-0 items-center gap-2.5', className)}
    >
      <span className="relative block size-9 shrink-0 lg:size-10">
        <img
          src={MEDIA.logoWhite}
          alt=""
          className={cn(
            'absolute inset-0 h-full w-full object-contain transition-opacity duration-500',
            white ? 'opacity-100' : 'opacity-0',
          )}
        />
        <img
          src={MEDIA.logo}
          alt=""
          className={cn(
            'absolute inset-0 h-full w-full object-contain transition-opacity duration-500 dark:rounded-full dark:bg-on-media dark:p-0.5',
            white ? 'opacity-0' : 'opacity-100',
          )}
        />
      </span>
      <span
        className={cn(
          'flex flex-col leading-none font-bold tracking-tight transition-colors duration-500',
          white ? 'text-on-media' : 'text-title',
        )}
      >
        <span className="text-[15px] lg:text-base">Siger</span>
        <span
          className={cn(
            'text-[11px] font-semibold tracking-[0.18em] uppercase lg:text-xs',
            white ? 'text-on-media-accent' : 'text-brand',
          )}
        >
          Education
        </span>
      </span>
    </Link>
  )
}
