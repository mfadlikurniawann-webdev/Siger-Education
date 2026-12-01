import { cva, type VariantProps } from 'class-variance-authority'

/** Varian tombol: Primary oranye, Dark indigo tua, White di atas kartu, Glass di atas foto, Link teks. */
export const buttonVariants = cva(
  'group/button relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-soft select-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-out-soft',
  {
    variants: {
      variant: {
        primary:
          'bg-brand-fill text-on-media shadow-e1 hover:bg-brand-fill-hover hover:shadow-e2 before:absolute before:inset-y-0 before:left-0 before:w-1/3 before:-translate-x-full before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-on-media/35 before:to-transparent before:transition-transform before:duration-700 before:ease-out-soft hover:before:translate-x-[400%]',
        dark: 'bg-brand-strong text-on-media shadow-e1 hover:bg-brand-fill dark:bg-brand-fill dark:hover:bg-brand-fill-hover before:absolute before:inset-y-0 before:left-0 before:w-1/3 before:-translate-x-full before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-on-media/30 before:to-transparent before:transition-transform before:duration-700 before:ease-out-soft hover:before:translate-x-[400%]',
        white:
          'border border-line bg-surface text-ink shadow-e1 hover:border-brand/40 hover:text-brand',
        /* Di atas video: kaca tipis bertulisan putih, pengganti tombol putih polos. */
        glass:
          'border border-on-media/35 bg-on-media/12 text-on-media backdrop-blur-md hover:bg-on-media/22',
        link: 'text-brand hover:text-brand-hover',
      },
      size: {
        md: 'h-11 px-5 text-sm font-semibold',
        lg: 'h-[54px] px-6 text-base font-medium',
      },
    },
    compoundVariants: [{ variant: 'link', className: 'h-auto px-0 shadow-none' }],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonVariants>
