import { Reveal } from './Reveal'

export function SectionHeading({
  label,
  title,
  intro,
}: {
  label: string
  title: string
  intro?: string
}) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <p className="section-label">{label}</p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-4 font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={160}>
          <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
