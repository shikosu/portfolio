import type { Metadata, Viewport } from 'next'
import './globals.css'
import { LangProvider } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Portfolio — Ingénieur Électronique',
  description: 'Portfolio professionnel — Ingénieur mixte hardware, firmware & software spécialisé en électronique et semiconducteurs.',
  keywords: ['électronique', 'semiconducteur', 'hardware', 'firmware', 'FPGA', 'embedded', 'portfolio'],
  authors: [{ name: 'Téo Vidal' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080B0F',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-bg text-text antialiased">
        <LangProvider>
          {children}
        </LangProvider>
      </body>
    </html>
  )
}
