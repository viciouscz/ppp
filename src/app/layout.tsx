import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/Layout/Navigation'
import { Footer } from '@/components/Layout/Footer'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    template: '%s | PMTISK - Profesionální tisk v Brně',
    default: 'PMTISK - Profesionální tisk fotografií a obchodních materiálů',
  },
  description: 'PMTISK - Profesionální tisk fotografií, obchodních materiálů a velkoformátový tisk v Brně. Rychlé dodání, kvalitní materiály, ekologické balení.',
  keywords: ['tisk', 'fotografie', 'obchodní materiály', 'vizitky', 'letáky', 'plakáty', 'Brno', 'tiskárna'],
  authors: [{ name: 'PMTISK', url: 'https://pmtisk.cz' }],
  creator: 'PMTISK',
  publisher: 'PMTISK',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: 'https://pmtisk.cz',
    siteName: 'PMTISK',
    title: 'PMTISK - Profesionální tisk v Brně',
    description: 'PMTISK - Profesionální tisk fotografií, obchodních materiálů a velkoformátový tisk v Brně.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PMTISK - Profesionální tisk v Brně',
    description: 'PMTISK - Profesionální tisk fotografií, obchodních materiálů a velkoformátový tisk v Brně.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="cs" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Navigation />
          <main className="flex-grow container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  )
}