import { approach } from '@/data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Approach() {
  return (
    <section id="aanpak" className="scroll-mt-24 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading label={approach.label} title={approach.title} />
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {approach.steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 110}>
              <article className="group relative h-full rounded-3xl border border-line bg-panel p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-panel-2">
                <span className="font-display text-6xl font-light text-gold/80 italic transition-colors duration-500 group-hover:text-gold">
                  {step.n}
                </span>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
