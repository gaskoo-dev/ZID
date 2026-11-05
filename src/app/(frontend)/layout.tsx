import type { Metadata } from 'next'
import { bodoniModa, poppins } from '@/lib/fonts'
import '../globals.css'
import HeaderWrapper from '@/components/HeaderWrapper'
import FooterWrapper from '@/components/FooterWrapper'
import PageTransition from '@/components/PageTransition'
import Providers from '@/components/Providers'
import BackToTop from '@/components/BackToTop'
import React from 'react'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/constants'

// SITE_URL imported from @/lib/constants

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ZID — Zorana Interior Design | Dizajn interijera Split',
    template: '%s | ZID Interijeri',
  },
  description:
    'ZID — studio za uređenje i stiliziranje interijera gdje minimalizam susreće toplinu. Pretvaramo vašu viziju u stvarnost, a vaš dom u mjesto u kojem pripadate.',
  keywords: [
    'dizajn interijera split',
    'dizajn interijera',
    'uređenje interijera',
    'dizajnerica interijera',
    'stiliziranje interijera',
    'ZID interijeri',
  ],
  openGraph: {
    type: 'website',
    locale: 'hr_HR',
    siteName: 'ZID Interijeri',
    url: SITE_URL,
  },
}

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hr" className={`${bodoniModa.variable} ${poppins.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/ZID-logo.png" as="image" fetchPriority="high" />
      </head>
      <body className="antialiased">
        <JsonLd />
        <Providers>
          <HeaderWrapper />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
          <FooterWrapper />
          <BackToTop />
        </Providers>
      </body>
    </html>
  )
}
