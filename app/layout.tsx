import type { Metadata } from 'next'
import {
  Sora,
  Hanken_Grotesk,
  JetBrains_Mono,
} from 'next/font/google'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  weight: ['400', '500', '600'],
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'OriMind AI — Intelligent Systems for Real Estate Businesses',
  description:
    'OriMind AI designs intelligent operational systems for real estate businesses. Organize properties, coordinate teams, and gain visibility as you grow.',
  openGraph: {
    title: 'OriMind AI — Intelligent Systems for Real Estate Businesses',
    description:
      'OriMind AI designs intelligent operational systems for real estate businesses. Organize properties, coordinate teams, and gain visibility as you grow.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${hanken.variable} ${jetbrains.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  )
}
