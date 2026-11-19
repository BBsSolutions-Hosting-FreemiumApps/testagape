import { Sparkle } from 'lucide-react'
import { marqueeItems } from '@/data/content'

export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems]
  return (
    <div className="relative overflow-hidden border-y border-line bg-panel/60 py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10 pr-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-xl italic text-ink/80 whitespace-nowrap sm:text-2xl">
              {item}
            </span>
            <Sparkle className="size-4 shrink-0 text-gold" />
          </span>
        ))}
      </div>
    </div>
  )
}
