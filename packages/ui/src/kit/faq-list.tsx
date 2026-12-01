import { Accordion } from '@base-ui/react/accordion'
import { Reveal } from './reveal'

export type FaqItem = { question: string; answer: string }

/** CP / FAQ Item: kartu putih radius 16 yang membuka dengan tinggi beranimasi, tanda plus jadi minus. */
export function FaqList({ items }: { items: readonly FaqItem[] }) {
  return (
    <Accordion.Root defaultValue={[0]} className="mx-auto flex w-full max-w-[880px] flex-col gap-3">
      {items.map((item, i) => (
        <Reveal effect="blur" key={item.question} delay={i * 70} y={16}>
          <Accordion.Item
            value={i}
            className="rounded-md border border-line bg-surface shadow-e1 transition-shadow duration-300 hover:shadow-e2"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex min-h-[66px] w-full items-center justify-between gap-6 px-6 py-5 text-left text-base font-medium text-ink">
                {item.question}
                <span
                  aria-hidden="true"
                  className="relative grid size-5 shrink-0 place-items-center text-ink-secondary"
                >
                  <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
                  <span className="absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-500 ease-out-soft group-data-[panel-open]:scale-y-0" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height,opacity] duration-500 ease-out-soft data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0">
              <p className="px-6 pb-5 text-sm leading-relaxed text-ink-secondary">{item.answer}</p>
            </Accordion.Panel>
          </Accordion.Item>
        </Reveal>
      ))}
    </Accordion.Root>
  )
}
