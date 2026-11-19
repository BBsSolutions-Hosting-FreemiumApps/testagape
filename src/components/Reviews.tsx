import { Star } from 'lucide-react'
import { reviews } from '@/data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 border-t border-line bg-panel/40 py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading label={reviews.label} title={reviews.title} />
          <Reveal delay={120}>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-5 py-4">
              <span className="font-display text-4xl font-medium text-gold-soft">{reviews.aggregate.value}</span>
              <div>
                <div className="flex gap-0.5 text-gold" aria-label={`${reviews.aggregate.value} van ${reviews.aggregate.max} sterren`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-gold" />
                  ))}
                </div>
                <p className="mt-1 text-sm text-muted">{reviews.aggregate.count}</p>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {reviews.items.map((r, i) => (
            <Reveal key={r.name} delay={i * 110}>
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-bg p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40">
                <div className="flex gap-0.5 text-gold" aria-label="5 van 5 sterren">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-gold" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed font-light text-balance">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4 text-sm">
                  <span className="font-semibold text-ink">{r.name}</span>
                  <span className="text-muted"> · {r.place}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
