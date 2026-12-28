'use client'

import { Cctv, Monitor, Network } from 'lucide-react'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const icons: Record<string, typeof Network> = {
  networking: Network,
  computers: Monitor,
  security: Cctv,
}

export function Services() {
  const { t } = useLanguage()

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="services-title"
          title={t.services.heading}
          intro={t.services.intro}
        />

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
          {t.services.groups.map((group, index) => {
            const Icon = icons[group.id] ?? Network

            return (
              <Reveal key={group.id} delay={index * 90} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/45 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-primary/85">
                      {group.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>

                  <ul className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[15px] leading-relaxed text-foreground/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
