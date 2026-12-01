import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { buttonVariants, type ButtonVariantProps } from '@siger/ui/ui/button'
import { cn } from '@siger/ui/lib/utils'

type LinkButtonProps = ButtonVariantProps & {
  children: ReactNode
  /** Rute internal, atau alamat lengkap untuk tautan keluar yang dibuka di tab baru. */
  to: string
  className?: string
  icon?: 'none' | 'arrow' | 'external'
  leading?: ReactNode
}

/** Tombol yang sebenarnya tautan; panahnya, bila ada, bergeser saat disorot. */
export function LinkButton({
  children,
  to,
  variant,
  size,
  className,
  icon = 'none',
  leading,
}: LinkButtonProps) {
  const external = /^(https?:|mailto:|tel:)/.test(to)
  const classes = cn(buttonVariants({ variant, size }), className)
  let tail: ReactNode = null
  if (icon === 'external') {
    tail = (
      <ArrowUpRight
        aria-hidden="true"
        className="group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
      />
    )
  } else if (icon === 'arrow') {
    tail = <ArrowRight aria-hidden="true" className="group-hover/button:translate-x-1" />
  }

  if (external) {
    return (
      <a href={to} className={classes} target="_blank" rel="noopener noreferrer">
        {leading}
        {children}
        {tail}
      </a>
    )
  }
  return (
    <Link to={to} className={classes}>
      {leading}
      {children}
      {tail}
    </Link>
  )
}
