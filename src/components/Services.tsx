import {
  CircleDot,
  Flame,
  Hand,
  Leaf,
  ShieldPlus,
  Sparkles,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import { services, site, type Service } from '@/data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const iconMap: Record<Service['icon'], LucideIcon> = {
  Sparkles,
  CircleDot,
  Flame,
  Leaf,
  Hand,
  ShieldPlus,
}

export function Services() {
  return (
    <section id="behandelingen" className="scroll-mt-24 border-t border-line bg-panel/40 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          label={services.label}
          title={services.title}
          intro="Van éénmalige ontspanning tot een traject van meerdere sessies — jij kiest wat bij je past."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <Reveal key={s.name} delay={(i % 3) * 100}>
                <article className="group flex h-full flex-col rounded-3xl border border-line bg-bg p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_20px_60px_-20px_rgba(201,163,92,0.25)]">
                  <div className="flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-line bg-panel text-gold transition-colors duration-500 group-hover:border-gold/50 group-hover:bg-gold group-hover:text-bg">
                      <Icon className="size-5" />
                    </span>
                    <ArrowUpRight className="size-5 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-medium tracking-tight">{s.name}</h3>
                  <p className="mt-2.5 flex-1 leading-relaxed text-muted">{s.desc}</p>
                  <p className="mt-6 border-t border-line pt-4 text-sm font-semibold text-gold-soft">
                    {s.meta}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
        <Reveal delay={150}>
          <p className="mt-10 text-center text-muted">
            Twijfel je welke behandeling bij je past?{' '}
            <a href={`tel:${site.phone.tel}`} className="link-underline font-medium text-ink">
              Bel {site.phone.display}
            </a>{' '}
            — we denken gratis met je mee.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
