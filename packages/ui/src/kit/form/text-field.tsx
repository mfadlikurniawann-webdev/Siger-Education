import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cn } from '@siger/ui/lib/utils'

type FieldMeta = { label: string; error?: string; hint?: string }

const inputClass =
  'w-full rounded-sm border bg-surface px-3.5 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink-muted hover:border-brand/50 focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/10'

function FieldShell({
  id,
  label,
  error,
  hint,
  className,
  children,
}: FieldMeta & { id: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

function describedBy(id: string, error?: string, hint?: string): string | undefined {
  if (error) return `${id}-error`
  return hint ? `${id}-hint` : undefined
}

/** Isian satu baris berlabel dengan pesan galat atau petunjuk di bawahnya. */
export function TextField({
  label,
  error,
  hint,
  className,
  ...rest
}: ComponentPropsWithRef<'input'> & FieldMeta) {
  const id = useId()
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} className={className}>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(inputClass, error ? 'border-danger' : 'border-line-strong', 'min-h-11')}
        {...rest}
      />
    </FieldShell>
  )
}

/** Isian banyak baris berlabel, bentuknya sama dengan TextField. */
export function TextAreaField({
  label,
  error,
  hint,
  className,
  ...rest
}: ComponentPropsWithRef<'textarea'> & FieldMeta) {
  const id = useId()
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} className={className}>
      <textarea
        id={id}
        rows={3}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(
          inputClass,
          error ? 'border-danger' : 'border-line-strong',
          'min-h-20 resize-y py-2.5 leading-relaxed',
        )}
        {...rest}
      />
    </FieldShell>
  )
}
