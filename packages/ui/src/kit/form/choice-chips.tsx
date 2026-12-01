import { useId } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@siger/ui/lib/utils'

type BaseProps<T extends string> = {
  label: string
  /** Keterangan kecil di samping label, misalnya "Boleh lebih dari satu". */
  hint?: string
  options: readonly T[]
  /** Label tampilan bila nilai pilihan berbeda dari teks yang dilihat pengunjung. */
  optionLabel?: (option: T) => string
  error?: string
}

type SingleProps<T extends string> = BaseProps<T> & {
  multiple?: false
  value: T | undefined
  onChange: (value: T) => void
}

type MultipleProps<T extends string> = BaseProps<T> & {
  multiple: true
  value: readonly T[]
  onChange: (value: T[]) => void
}

/** Pilihan berbentuk chip dengan centang pada yang terpilih; tunggal seperti radio, atau jamak. */
export function ChoiceChips<T extends string>(props: SingleProps<T> | MultipleProps<T>) {
  const id = useId()
  const { label, hint, options, optionLabel, error } = props

  const isSelected = (option: T) =>
    props.multiple ? props.value.includes(option) : props.value === option

  const toggle = (option: T) => {
    if (props.multiple) {
      const next = props.value.includes(option)
        ? props.value.filter((v) => v !== option)
        : [...props.value, option]
      props.onChange(next)
    } else {
      props.onChange(option)
    }
  }

  return (
    <fieldset className="flex flex-col gap-2" aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-ink">
        {label}
        {hint ? <span className="text-xs font-normal text-ink-muted">{hint}</span> : null}
      </legend>
      <div
        role={props.multiple ? 'group' : 'radiogroup'}
        aria-label={label}
        className="flex flex-wrap gap-2"
      >
        {options.map((option) => {
          const selected = isSelected(option)
          return (
            <button
              key={option}
              type="button"
              role={props.multiple ? 'checkbox' : 'radio'}
              aria-checked={selected}
              onClick={() => toggle(option)}
              className={cn(
                'inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-300 ease-out-soft active:scale-95',
                selected
                  ? 'border-brand bg-brand-tint text-brand-strong dark:text-brand'
                  : 'border-line bg-surface text-ink-secondary hover:border-brand/50 hover:text-ink',
              )}
            >
              <Check
                aria-hidden="true"
                className={cn(
                  'size-4 transition-[width,opacity] duration-300',
                  selected ? 'w-4 opacity-100' : 'w-0 opacity-0',
                )}
              />
              {optionLabel ? optionLabel(option) : option}
            </button>
          )
        })}
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </fieldset>
  )
}
