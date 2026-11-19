import { ArrowDown, Star } from 'lucide-react'
import { hero, site } from '@/data/content'
import { Reveal } from './Reveal'

function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-line bg-panel lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 size-96 rounded-full bg-gold/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 size-[28rem] rounded-full bg-[#7a5a2e]/40 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 400 500"
        className="absolute inset-0 h-full w-full animate-spin-slow opacity-70"
        style={{ transformOrigin: '50% 42%' }}
      >
        <g fill="none" stroke="#c9a35c" strokeOpacity="0.5">
          <circle cx="200" cy="210" r="150" strokeWidth="1" strokeDasharray="3 7" />
          <circle cx="200" cy="210" r="110" strokeWidth="1" />
          <circle cx="200" cy="210" r="70" strokeWidth="1" strokeDasharray="2 6" />
        </g>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="size-40 animate-float text-gold" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M100 30c12 14 17 26 17 38a17 17 0 0 1-34 0c0-12 5-24 17-38z" fill="currentColor" stroke="none" />
            <path d="M45 62c14 2 24 10 29 21M155 62c-14 2-24 10-29 21" />
            <path d="M35 96c12 14 27 21 43 21s31-7 43-21" />
            <path d="M60 150c12 8 26 12 40 12s28-4 40-12" strokeOpacity="0.6" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-line bg-bg/70 px-5 py-4 backdrop-blur-md">
        <div className="flex items-center gap-1 text-gold" aria-label="4,9 van 5 sterren">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-4 fill-gold" />
          ))}
        </div>
        <p className="text-sm text-muted">
          <span className="font-semibold text-ink">4,9/5</span> uit 180+ reviews
        </p>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="absolute top-[-20rem] left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="section-label inline-flex items-center gap-3">
              <span className="inline-block size-2 rounded-full bg-gold" aria-hidden="true" />
              {hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.98] font-medium tracking-tight text-balance">
              {hero.titleA}{' '}
              <em className="font-light text-gold-soft italic">{hero.titleEm}</em>{' '}
              {hero.titleB}
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{hero.sub}</p>
          </Reveal>
          <Reveal delay={260} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={hero.ctaPrimary.href}
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-bg transition-transform duration-300 hover:scale-[1.03]"
            >
              {hero.ctaPrimary.label}
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href={hero.ctaSecondary.href}
              className="link-underline inline-flex items-center px-2 py-3.5 text-base font-medium text-ink/85"
            >
              {hero.ctaSecondary.label}
            </a>
          </Reveal>
          <Reveal delay={340}>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-7">
              {hero.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-medium text-gold-soft sm:text-3xl">{s.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={200} className="lg:pl-6">
          <HeroArt />
        </Reveal>
      </div>
    </section>
  )
}
