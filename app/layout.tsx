import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Analytics } from '@/components/analytics'
import { Toaster } from '@/components/ui/toaster-renderer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Amp One - Spotify Growth Campaigns for Independent Artists',
  description: 'Transparent, safe Spotify growth campaigns. No bots. No fake streams. Real algorithmic discovery through targeted ads and strategic optimization.',
  openGraph: {
    title: 'Amp One - Spotify Growth Campaigns',
    description: 'Transparent, safe Spotify growth campaigns for independent artists.',
    type: 'website',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Amp One',
              description: 'Spotify growth campaigns for independent artists',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ampone.com',
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}

