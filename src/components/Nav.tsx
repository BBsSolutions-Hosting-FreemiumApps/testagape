import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks, site } from '@/data/content'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn('flex items-center gap-2.5', className)} aria-label="Agape — naar boven">
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#c9a35c" fillOpacity="0.12" />
        <g fill="none" stroke="#c9a35c" strokeWidth="3" strokeLinecap="round">
          <path d="M32 12c5 6 7 11 7 16a7 7 0 0 1-14 0c0-5 2-10 7-16z" fill="#c9a35c" stroke="none" />
          <path d="M18 26c6 1 10 4 12 9M46 26c-6 1-10 4-12 9" />
          <path d="M14 40c5 6 11 9 18 9s13-3 18-9" />
        </g>
      </svg>
      <span className="font-display text-2xl font-medium tracking-tight">Agape</span>
    </a>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || open
          ? 'border-b border-line bg-bg/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-x flex h-18 items-center justify-between py-3">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hoofdmenu">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-sm font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phone.tel}`}
            className="group hidden items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-bg transition-transform duration-300 hover:scale-[1.03] sm:inline-flex"
          >
            Plan een consult
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Menu sluiten' : 'Menu openen'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-bg/95 px-6 py-4 backdrop-blur-xl lg:hidden" aria-label="Mobiel menu">
          <ul className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-display text-2xl text-ink/90 hover:bg-panel"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={`tel:${site.phone.tel}`}
                className="block rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-bg"
              >
                Plan een consult — {site.phone.display}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
