import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'
import { SarasBadge } from '@/components/saras-badge' // 1. Import your new component here

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'Saaj Boutique | Handpicked Sarees, Kurtis & Ethnic Wear',
  description:
    'Saaj Boutique brings you handpicked sarees, kurtis, dress materials, and handcrafted jewelry. Curated ethnic wear with love — order via Facebook or WhatsApp.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf6ee',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light bg-background ${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}

        {/* 2. Add your badge right above the closing body tag */}
        <SarasBadge />
      </body>
    </html>
  )
}