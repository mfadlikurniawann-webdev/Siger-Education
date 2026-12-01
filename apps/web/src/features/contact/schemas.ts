import { z } from 'zod'
import { PROGRAM_IDS } from '@/services/programs'
import { DESTINATION_IDS } from '@/services/destinations'
import { LEVELS, type FormCopy } from './copy'

const PHONE = /^\+?[0-9]{9,15}$/

/** Skema form konsultasi dengan pesan galat dalam bahasa aktif. */
export function makeConsultSchema(errors: FormCopy['errors']) {
  return z.object({
    name: z.string().trim().min(2, errors.name).max(120),
    email: z.email(errors.email),
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/[\s-]/g, ''))
      .refine((v) => PHONE.test(v), errors.phone),
    level: z.enum(LEVELS).optional(),
    programs: z.array(z.enum(PROGRAM_IDS)),
    destinations: z.array(z.enum(DESTINATION_IDS)),
    message: z.string().trim().max(1000, errors.message),
  })
}

type ConsultSchema = ReturnType<typeof makeConsultSchema>
export type ConsultInput = z.input<ConsultSchema>
export type Consult = z.output<ConsultSchema>

/** Ringkasan pesan untuk WhatsApp dalam bahasa aktif; hanya baris yang terisi yang ikut. */
export function consultText(
  v: Consult,
  form: FormCopy,
  labels: { program: (id: string) => string; destination: (id: string) => string },
): string {
  const t = form.text
  return [
    t.hello(v.name),
    v.level ? `${t.level}: ${form.levels[v.level]}` : '',
    v.programs.length ? `${t.programs}: ${v.programs.map(labels.program).join(', ')}` : '',
    v.destinations.length
      ? `${t.destinations}: ${v.destinations.map(labels.destination).join(', ')}`
      : '',
    v.message ? `${t.message}: ${v.message}` : '',
    `Email: ${v.email}`,
    `WhatsApp: ${v.phone}`,
  ]
    .filter(Boolean)
    .join('\n')
}
