'use client'

import { MapPin } from 'lucide-react'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export function ServiceArea() {
  const { t } = useLanguage()
  const base = t.serviceArea.places[0]

  return (
    <section
      id="service-area"
      aria-labelledby="service-area-title"
      className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              id="service-area-title"
              title={t.serviceArea.heading}
              intro={t.serviceArea.intro}
            />

            <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {t.serviceArea.placesLabel}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {t.serviceArea.places.map((place, index) => (
                <li
                  key={place}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm',
                    index === 0
                      ? 'border-primary/50 bg-primary/10 text-foreground'
                      : 'border-border bg-card text-foreground/85',
                  )}
                >
                  {index === 0 ? (
                    <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  ) : null}
                  {place}
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="w-full lg:w-[320px]">
            <div className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center rounded-2xl border border-border bg-card sm:max-w-[340px] lg:max-w-none">
              <span
                aria-hidden="true"
                className="absolute inset-6 rounded-full border border-primary/10"
              />
              <span
                aria-hidden="true"
                className="absolute inset-[38px] rounded-full border border-primary/20"
              />
              <span
                aria-hidden="true"
                className="absolute inset-[72px] rounded-full border border-primary/35 bg-primary/[0.06]"
              />

              <span className="absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                {t.serviceArea.radiusLabel}
              </span>

              <div className="relative z-10 flex flex-col items-center gap-2.5 px-4 text-center">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary/60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
                <span className="max-w-[130px] font-display text-base font-semibold leading-snug text-foreground">
                  {base}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t.serviceArea.baseLabel}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
