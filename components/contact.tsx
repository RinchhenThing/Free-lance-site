'use client'

import { ArrowUpRight, Info, Mail, MessageCircle, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { Reveal } from '@/components/reveal'
import { contactLinks, siteConfig } from '@/lib/config'
import { cn } from '@/lib/utils'

type ContactTileProps = {
  href: string
  icon: typeof Phone
  label: string
  value: string
  external?: boolean
  highlight?: boolean
}

function ContactTile({ href, icon: Icon, label, value, external, highlight }: ContactTileProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group flex items-center gap-3.5 rounded-xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:p-5',
        highlight
          ? 'border-primary/60 bg-primary text-primary-foreground hover:bg-primary/90'
          : 'border-border bg-background/70 text-foreground hover:border-primary/50 hover:bg-background',
      )}
    >
      <span
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
          highlight
            ? 'bg-primary-foreground/10 text-primary-foreground'
            : 'border border-primary/30 bg-primary/10 text-primary',
        )}
      >
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={1.9} />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            'block text-xs font-medium uppercase tracking-wider',
            highlight ? 'text-primary-foreground/75' : 'text-muted-foreground',
          )}
        >
          {label}
        </span>
        <span className="mt-0.5 block truncate font-mono text-[15px]">{value}</span>
      </span>
      <ArrowUpRight
        className={cn(
          'h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
          highlight
            ? 'text-primary-foreground/80'
            : 'text-muted-foreground group-hover:text-primary',
        )}
        aria-hidden="true"
      />
    </a>
  )
}

export function Contact() {
  const { t } = useLanguage()

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-card p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="blueprint-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(130%_100%_at_100%_0%,black,transparent_65%)]"
            />

            <div className="relative">
              <span aria-hidden="true" className="mb-4 block h-px w-8 bg-primary" />
              <h2
                id="contact-title"
                className="font-display text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl"
              >
                {t.contact.heading}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
                {t.contact.lede}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <ContactTile
                  href={contactLinks.whatsappHref(t.whatsappMessage)}
                  icon={MessageCircle}
                  label={t.contact.channels.whatsapp}
                  value={siteConfig.whatsapp}
                  external
                  highlight
                />
                <ContactTile
                  href={contactLinks.phoneHref}
                  icon={Phone}
                  label={t.contact.channels.phone}
                  value={siteConfig.phone}
                />
                <ContactTile
                  href={contactLinks.emailHref}
                  icon={Mail}
                  label={t.contact.channels.email}
                  value={siteConfig.email}
                />
              </div>

              <p className="mt-6 flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {t.contact.pricingNote}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
