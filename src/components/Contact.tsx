import { Clock, Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import { contact, site } from '@/data/content'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line bg-panel/40 py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gold/25 bg-gradient-to-b from-panel-2 to-bg px-7 py-16 text-center sm:px-16 sm:py-24">
            <div
              aria-hidden="true"
              className="absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
            />
            <p className="section-label relative">{contact.label}</p>
            <h2 className="relative mx-auto mt-4 max-w-2xl font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
              {contact.title}
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">{contact.sub}</p>
            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-4 text-base font-semibold text-bg transition-transform duration-300 hover:scale-[1.04]"
              >
                <Phone className="size-4" />
                {site.phone.display}
              </a>
              <a
                href={`tel:${site.mobile.tel}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg/60 px-8 py-4 text-base font-semibold text-ink transition-colors duration-300 hover:border-gold/60 hover:text-gold-soft"
              >
                <MessageCircle className="size-4" />
                App {site.mobile.display}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg/60 px-8 py-4 text-base font-semibold text-ink transition-colors duration-300 hover:border-gold/60 hover:text-gold-soft"
              >
                <Mail className="size-4" />
                {site.email}
              </a>
            </div>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Reveal delay={80}>
            <div className="h-full rounded-3xl border border-line bg-bg p-7">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line bg-panel text-gold">
                <MapPin className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-medium">Bezoekadres</h3>
              <p className="mt-2 leading-relaxed text-muted">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="h-full rounded-3xl border border-line bg-bg p-7">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line bg-panel text-gold">
                <Clock className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-medium">Openingstijden</h3>
              <ul className="mt-2 space-y-1.5 text-muted">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4 text-sm sm:text-base">
                    <span>{h.days}</span>
                    <span className="text-ink/85">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className="h-full rounded-3xl border border-line bg-bg p-7">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line bg-panel text-gold">
                <Phone className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-medium">Direct contact</h3>
              <p className="mt-2 leading-relaxed text-muted">
                Tel <a href={`tel:${site.phone.tel}`} className="link-underline text-ink">{site.phone.display}</a>
                <br />
                <a href={`mailto:${site.email}`} className="link-underline text-ink">{site.email}</a>
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <p className="mt-10 text-center text-sm text-muted">{contact.disclaimer}</p>
        </Reveal>
      </div>
    </section>
  )
}
