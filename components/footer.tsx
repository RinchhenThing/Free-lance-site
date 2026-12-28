'use client'

import { Container } from '@/components/container'
import { useLanguage } from '@/components/language-provider'
import { siteConfig } from '@/lib/config'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border/70 py-8">
      <Container className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}
        </p>
        <p>{t.footer.location}</p>
      </Container>
    </footer>
  )
}
