import fs from 'node:fs'
import path from 'node:path'
import { LandingPage } from '@/components/landing-page'
import { isPlaceholder, siteConfig } from '@/lib/config'

function hasHeroPhoto() {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', siteConfig.photo))
  } catch {
    return false
  }
}

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.name,
  description:
    'IT support, networking, CCTV and biometric attendance services for businesses, schools and homes in Kathmandu Valley, Nepal.',
  areaServed: 'Kathmandu Valley, Nepal',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Budhanilkantha, Kathmandu',
    addressCountry: 'NP',
  },
  knowsAbout: [
    'Computer networking',
    'IT support',
    'CCTV installation',
    'Biometric attendance systems',
  ],
  ...(isPlaceholder(siteConfig.phone) ? {} : { telephone: siteConfig.phone }),
  ...(isPlaceholder(siteConfig.email) ? {} : { email: siteConfig.email }),
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify escapes quotes; `<` is escaped to keep the script tag closed.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema).replace(/</g, '\\u003c'),
        }}
      />
      <LandingPage photoAvailable={hasHeroPhoto()} />
    </>
  )
}
