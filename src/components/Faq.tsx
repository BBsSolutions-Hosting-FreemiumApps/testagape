import { Plus } from 'lucide-react'
import { faq } from '@/data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { cn } from '@/lib/utils'

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          label={faq.label}
          title={faq.title}
          intro="Staat je vraag er niet tussen? Mail ons — je krijgt eerlijk antwoord, ook als acupunctuur niet de beste keuze voor je is."
        />
        <div>
          {faq.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 60}>
              <details
                className={cn(
                  'group border-line [&:not(:last-child)]:border-b',
                  i === 0 && 'border-t',
                )}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-xl font-medium tracking-tight text-balance sm:text-2xl">
                    {item.q}
                  </span>
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-gold transition-transform duration-300 group-open:rotate-45 group-open:border-gold">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed text-muted">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
