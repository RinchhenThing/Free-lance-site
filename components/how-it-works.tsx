'use client'

import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="how-it-works-title"
          title={t.howItWorks.heading}
          intro={t.howItWorks.intro}
        />

        <ol className="relative mt-10 grid gap-8 sm:mt-12 md:grid-cols-4 md:gap-6">
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-4 hidden h-px bg-gradient-to-r from-primary/70 via-border to-transparent md:block"
          />

          {t.howItWorks.steps.map((step, index) => (
            <Reveal key={step.title} as="li" delay={index * 80} className="relative">
              <div className="flex gap-4 md:flex-col md:gap-0">
                <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/60 bg-background font-mono text-xs font-medium text-primary">
                  {index + 1}
                </span>
                <div className="md:mt-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
