import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Noto_Sans_Devanagari, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})
const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
})

const title = 'Rinchhen Thing — IT Support, Networking & CCTV in Kathmandu Valley'
const description =
  'IT support, networking, CCTV and biometric attendance for businesses, schools and homes in Kathmandu Valley. Based in Budhanilkantha, covering about 50 km around. WhatsApp, call or email.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'IT support Kathmandu',
    'networking Kathmandu',
    'CCTV installation Kathmandu',
    'biometric attendance Nepal',
    'computer repair Budhanilkantha',
    'Rinchhen Thing',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Rinchhen Thing',
    title,
    description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title,
    description,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#060d1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${inter.variable} ${spaceGrotesk.variable} ${devanagari.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
