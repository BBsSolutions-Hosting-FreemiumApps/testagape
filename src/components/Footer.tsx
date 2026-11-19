import { navLinks, site } from '@/data/content'
import { Logo } from './Nav'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line pt-16 pb-10">
      <div className="container-x">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm leading-relaxed text-muted">
              {site.tagline} in {site.city}. Rust, aandacht en vakmanschap — sinds 2019.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-sm text-ink/75 hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p
          aria-hidden="true"
          className="mt-14 bg-gradient-to-r from-gold/60 via-gold-soft to-gold/60 bg-clip-text text-center font-display text-[clamp(4rem,14vw,11rem)] leading-none font-medium tracking-tight text-transparent select-none"
        >
          Agape
        </p>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 text-sm text-muted sm:flex-row">
          <p>
            © {year} Agape · KvK {site.kvk} · BTW {site.btw}
          </p>
          <p>Gebouwd met Vite, React &amp; Tailwind — live via GitHub Pages</p>
        </div>
      </div>
    </footer>
  )
}
