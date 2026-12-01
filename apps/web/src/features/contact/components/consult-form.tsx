import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Dialog } from '@base-ui/react/dialog'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { TextAreaField, TextField } from '@siger/ui/kit/form/text-field'
import { ChoiceChips } from '@siger/ui/kit/form/choice-chips'
import { buttonVariants } from '@siger/ui/ui/button'
import { WhatsAppIcon } from '@siger/ui/ui/brand-icons'
import { pauseSmoothScroll } from '@siger/ui/lib/smooth-scroll'
import { PROGRAM_IDS, usePrograms, type ProgramId } from '@/services/programs'
import { DESTINATION_IDS, useDestinations, type DestinationId } from '@/services/destinations'
import { whatsappUrl } from '@/shared/config/site'
import { LEVELS, useCopy } from '../copy'
import { consultText, makeConsultSchema, type Consult, type ConsultInput } from '../schemas'

const isProgram = (v: string | null): v is ProgramId => PROGRAM_IDS.includes(v as ProgramId)
const isDestination = (v: string | null): v is DestinationId =>
  DESTINATION_IDS.includes(v as DestinationId)

/**
 * Form konsultasi. Situs belum punya backend, jadi pesannya dirakit lalu dibuka di WhatsApp
 * pengunjung; tidak ada data yang disimpan di server.
 */
export function ConsultForm() {
  const { FORM } = useCopy()
  const programs = usePrograms()
  const destinations = useDestinations()
  const [params] = useSearchParams()
  const [sent, setSent] = useState(false)
  const fromProgram = params.get('layanan')
  const fromCountry = params.get('negara')

  const programLabel = (id: string) => programs.find((p) => p.id === id)?.title ?? id
  const destinationLabel = (id: string) => destinations.find((d) => d.id === id)?.name ?? id

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ConsultInput, unknown, Consult>({
    resolver: zodResolver(makeConsultSchema(FORM.errors)),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      level: undefined,
      programs: isProgram(fromProgram) ? [fromProgram] : [],
      destinations: isDestination(fromCountry) ? [fromCountry] : [],
      message: '',
    },
  })

  const submit = handleSubmit((values) => {
    const text = consultText(values, FORM, {
      program: programLabel,
      destination: destinationLabel,
    })
    window.open(whatsappUrl(text), '_blank', 'noopener')
    setSent(true)
    pauseSmoothScroll(true)
  })

  const closeSent = () => {
    setSent(false)
    pauseSmoothScroll(false)
  }

  return (
    <>
      <form
        noValidate
        onSubmit={submit}
        className="flex flex-col gap-6 rounded-xl border border-line bg-surface p-6 shadow-e2 sm:p-8"
      >
        <h2 className="text-xl font-semibold tracking-tight text-ink">{FORM.title}</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label={FORM.name}
            autoComplete="name"
            placeholder={FORM.namePlaceholder}
            error={errors.name?.message}
            className="sm:col-span-2"
            {...register('name')}
          />
          <TextField
            label={FORM.email}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={FORM.emailPlaceholder}
            error={errors.email?.message}
            {...register('email')}
          />
          <TextField
            label={FORM.phone}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder={FORM.phonePlaceholder}
            error={errors.phone?.message}
            {...register('phone')}
          />
        </div>

        <span aria-hidden="true" className="h-px bg-line" />

        <div className="flex flex-col gap-5">
          <Controller
            control={control}
            name="level"
            render={({ field }) => (
              <ChoiceChips
                label={FORM.level}
                options={LEVELS}
                optionLabel={(o) => FORM.levels[o]}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <Controller
            control={control}
            name="programs"
            render={({ field }) => (
              <ChoiceChips
                multiple
                label={FORM.programs}
                hint={FORM.many}
                options={PROGRAM_IDS}
                optionLabel={programLabel}
                value={field.value ?? []}
                onChange={field.onChange}
              />
            )}
          />
          <Controller
            control={control}
            name="destinations"
            render={({ field }) => (
              <ChoiceChips
                multiple
                label={FORM.destinations}
                hint={FORM.many}
                options={DESTINATION_IDS}
                optionLabel={destinationLabel}
                value={field.value ?? []}
                onChange={field.onChange}
              />
            )}
          />
          <TextAreaField
            label={FORM.message}
            placeholder={FORM.messagePlaceholder}
            error={errors.message?.message}
            {...register('message')}
          />
        </div>

        <button type="submit" className={buttonVariants({ size: 'lg', className: 'self-start' })}>
          <WhatsAppIcon className="size-4" />
          {FORM.submit}
        </button>
      </form>

      <Dialog.Root open={sent} onOpenChange={(open) => (open ? undefined : closeSent())}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-[80] bg-scrim/40 backdrop-blur-sm transition-opacity duration-500 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-[90] flex w-[min(362px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-xl bg-surface px-8 pt-8 pb-8 text-center shadow-e3 transition-[transform,opacity] duration-500 ease-pop outline-none data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:scale-90 data-[starting-style]:opacity-0">
            <motion.span
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.15 }}
              className="grid size-20 place-items-center rounded-full bg-brand-tint text-brand"
            >
              <Check aria-hidden="true" className="size-10" strokeWidth={2.5} />
            </motion.span>
            <Dialog.Title className="text-2xl font-semibold tracking-tight text-ink">
              {FORM.sentTitle}
            </Dialog.Title>
            <Dialog.Description className="text-sm text-ink-secondary">
              {FORM.sentBody}
            </Dialog.Description>
            <div className="mt-2 flex flex-col gap-2">
              <Link to="/" onClick={closeSent} className={buttonVariants()}>
                {FORM.sentHome}
              </Link>
              <button
                type="button"
                onClick={() => {
                  reset()
                  closeSent()
                }}
                className={buttonVariants({ variant: 'link' })}
              >
                {FORM.sentAgain}
              </button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
