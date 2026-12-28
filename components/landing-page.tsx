'use client'

import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { LanguageProvider, useLanguage } from '@/components/language-provider'
import { ServiceArea } from '@/components/service-area'
import { Services } from '@/components/services'

export function LandingPage({ photoAvailable }: { photoAvailable: boolean }) {
  return (
    <LanguageProvider>
      <Site photoAvailable={photoAvailable} />
    </LanguageProvider>
  )
}

function Site({ photoAvailable }: { photoAvailable: boolean }) {
  const { t } = useLanguage()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {t.skipToContent}
      </a>

      <Header />

      <main id="main">
        <Hero photoAvailable={photoAvailable} />
        <Services />
        <HowItWorks />
        <ServiceArea />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
