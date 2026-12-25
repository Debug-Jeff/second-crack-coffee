import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { DM_Sans, Gloock } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import React from 'react'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '600', '700'],
})

const gloock = Gloock({
  subsets: ['latin'],
  variable: '--font-gloock',
  weight: ['400'],
})

export const metadata: Metadata = {
  title: {
    default: 'Second Crack Coffee — Small-Batch Roastery',
    template: '%s | Second Crack Coffee',
  },
  description:
    'Small-batch East African coffee roasted to order. Every bag tells you where it grew, who grew it, and the day it was roasted.',
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      className={[dmSans.variable, gloock.variable, GeistMono.variable].filter(Boolean).join(' ')}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Providers>
          <AdminBar />
          <LivePreviewListener />

          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
