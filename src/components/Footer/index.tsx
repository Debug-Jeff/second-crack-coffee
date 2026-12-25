import type { Footer } from '@/payload-types'

import { FooterMenu } from '@/components/Footer/menu'
import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React, { Suspense } from 'react'
import { Logo } from '@/components/Logo/Logo'

const { COMPANY_NAME, SITE_NAME } = process.env

export async function Footer() {
  const footer: Footer = await getCachedGlobal('footer', 1)()
  const menu = footer.navItems || []
  const currentYear = new Date().getFullYear()
  const copyrightName = COMPANY_NAME || SITE_NAME || 'Second Crack Coffee Co.'

  return (
    <footer className="mt-auto border-t border-border bg-card text-sm text-muted-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link className="inline-flex items-center text-foreground" href="/">
              <Logo />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Small-batch Kenyan specialty coffee roasted every Tuesday and Friday on Kilimani
              Road, Nairobi.
            </p>
            <div className="pt-2 text-xs font-mono text-muted-foreground">
              14 Kilimani Road, Nairobi &middot; Daily 07:00 &ndash; 19:00
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground">
              Explore
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="hover:text-foreground transition-colors">
                  Shop Whole Bean
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="hover:text-foreground transition-colors">
                  Kilimani Café Menu
                </Link>
              </li>
              <li>
                <Link href="/#story" className="hover:text-foreground transition-colors">
                  Our Roastery
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-foreground transition-colors">
                  Track Orders
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <Suspense fallback={null}>
              <FooterMenu menu={menu} />
            </Suspense>
          </div>

          <div className="md:col-span-2 flex flex-col md:items-end justify-between gap-4">
            <ThemeSelector />
          </div>
        </div>
      </div>

      <div className="border-t border-border/80 py-6 text-xs">
        <div className="container flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p>
            &copy; {currentYear} {copyrightName}. Concept storefront by Jeff Mutugi.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest">
            Nairobi, Kenya
          </p>
        </div>
      </div>
    </footer>
  )
}
