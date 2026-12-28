'use client'

import { useEffect, useState } from 'react'
import { Menu, MessageCircle, X } from 'lucide-react'
import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { contactLinks, siteConfig } from '@/lib/config'
import { cn } from '@/lib/utils'
import type { Locale } from '@/lib/translations'

const navItems = [
  { href: '#services', key: 'services' },
  { href: '#how-it-works', key: 'howItWorks' },
  { href: '#service-area', key: 'serviceArea' },
  { href: '#about', key: 'about' },
  { href: '#contact', key: 'contact' },
] as const

const locales: Locale[] = ['en', 'ne']

export function Header() {
  const { locale, setLocale, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-3">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 font-display text-[13px] font-bold tracking-tight text-primary"
          >
            RT
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </span>
        </a>

        <nav aria-label={t.nav.label} className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t.language.label}
            className="flex items-center rounded-full border border-border bg-card p-0.5"
          >
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                onClick={() => setLocale(code)}
                aria-pressed={locale === code}
                className={cn(
                  'rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  locale === code
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {t.language[code]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-primary/50 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {menuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <div id="mobile-nav" className="border-t border-border/80 bg-background lg:hidden">
          <nav aria-label={t.nav.label} className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] text-foreground/90 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t.nav[item.key]}
              </a>
            ))}
            <a
              href={contactLinks.whatsappHref(t.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.nav.cta}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
