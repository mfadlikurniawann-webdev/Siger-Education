import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/** Angka sesuai bahasa halaman: 7.560 dan 4,9 dalam Indonesia, 7,560 dan 4.9 dalam Inggris. */
export function formatNumber(value: number, fractionDigits = 0): string {
  const locale =
    typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en-US' : 'id-ID'
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)
}
