import { Check } from 'lucide-react'
import { practitioner } from '@/data/content'
import { Reveal } from './Reveal'

export function Practitioner() {
  return (
    <section id="over" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="section-label">{practitioner.label}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl">
              {practitioner.name}
              <span className="mt-2 block text-xl font-normal text-muted italic sm:text-2xl">
                {practitioner.role}
              </span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{practitioner.bio}</p>
          </Reveal>
          <Reveal delay={220}>
            <ul className="mt-8 space-y-3.5">
              {practitioner.credentials.map((c) => (
                <li key={c} className="flex items-start gap-3 text-ink/90">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Check className="size-3" />
                  </span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={140}>
          <figure className="relative overflow-hidden rounded-[2rem] border border-line bg-panel p-10 sm:p-14">
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 size-72 rounded-full bg-gold/20 blur-3xl"
            />
            <span aria-hidden="true" className="font-display text-8xl leading-none text-gold/30">“</span>
            <blockquote className="relative font-display text-3xl leading-snug font-light text-balance italic sm:text-4xl">
              {practitioner.quote}
            </blockquote>
            <figcaption className="relative mt-8 text-sm font-semibold tracking-wide text-gold-soft uppercase">
              {practitioner.name}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
