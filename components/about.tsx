'use client'

import { GraduationCap } from 'lucide-react'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function About() {
  const { t } = useLanguage()

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading id="about-title" title={t.about.heading} />

            <p className="mt-6 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {t.about.body}
            </p>

            <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {t.about.toolkitLabel}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.about.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-border bg-card px-3 py-1.5 font-mono text-sm text-foreground/90"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="flex flex-col justify-center">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <GraduationCap className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={1.75} />
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {t.about.courseLabel}
                </p>
              </div>

              <p className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-foreground">
                {t.about.courseTitle}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{t.about.courseIssuer}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
