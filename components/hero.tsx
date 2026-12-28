'use client'

import { MessageCircle, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { HeroPortrait } from '@/components/hero-portrait'
import { useLanguage } from '@/components/language-provider'
import { contactLinks } from '@/lib/config'

export function Hero({ photoAvailable }: { photoAvailable: boolean }) {
  const { t } = useLanguage()

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative scroll-mt-20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />

      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-28">
        <div>
          <p className="rise flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
            {t.hero.kicker}
          </p>

          <h1
            id="hero-title"
            className="rise mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            {t.hero.titleLead}{' '}
            <span className="text-primary">{t.hero.titleAccent}</span>
          </h1>

          <p
            className="rise mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            {t.hero.subtitle}
          </p>

          <div
            className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href={contactLinks.whatsappHref(t.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-primary px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2} />
              {t.hero.whatsappCta}
            </a>
            <a
              href={contactLinks.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-border bg-card px-6 text-[15px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2} />
              {t.hero.callCta}
            </a>
          </div>
        </div>

        <div className="rise" style={{ animationDelay: '200ms' }}>
          <HeroPortrait
            photoAvailable={photoAvailable}
            alt={t.hero.photoAlt}
            tag={t.hero.photoTag}
            captionName={t.hero.captionName}
            captionRole={t.hero.captionRole}
          />
        </div>
      </Container>
    </section>
  )
}
