'use client'
import { CMSLink } from '@/components/Link'
import { Cart } from '@/components/Cart'
import { OpenCartButton } from '@/components/Cart/OpenCart'
import Link from 'next/link'
import React, { Suspense, useState } from 'react'

import { MobileMenu } from './MobileMenu'
import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { useAuth } from '@/providers/Auth'
import { usePathname } from 'next/navigation'
import { cn } from '@/utilities/cn'

type Props = {
  header: Header
}

export function HeaderClient({ header }: Props) {
  const cmsMenu = header.navItems || []
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
    } catch {
      /* already logged out */
    }
    window.location.href = '/'
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <nav className="container flex h-16 items-center justify-between gap-6">
        <div className="block flex-none md:hidden">
          <Suspense fallback={null}>
            <MobileMenu menu={cmsMenu} />
          </Suspense>
        </div>

        <div className="flex items-center gap-10">
          <Link className="flex items-center" href="/">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[0.14em] md:flex">
            <li>
              <Link
                href="/shop"
                className={cn(
                  'transition-colors hover:text-foreground',
                  pathname.startsWith('/shop') || pathname.startsWith('/products')
                    ? 'text-foreground'
                    : 'text-muted-foreground',
                )}
              >
                Coffee
              </Link>
            </li>
            <li>
              <Link
                href="/#menu"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Café Bar
              </Link>
            </li>
            <li>
              <Link
                href="/#story"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Roastery
              </Link>
            </li>
            {user && (
              <li>
                <Link
                  href="/orders"
                  className={cn(
                    'transition-colors hover:text-foreground',
                    pathname.startsWith('/orders')
                      ? 'text-foreground'
                      : 'text-muted-foreground',
                  )}
                >
                  Orders
                </Link>
              </li>
            )}
            {cmsMenu
              .filter(
                (item) =>
                  item.link.url &&
                  !['/shop', '/orders', '/'].includes(item.link.url) &&
                  item.link.label?.toLowerCase() !== 'shop',
              )
              .map((item) => (
                <li key={item.id}>
                  <CMSLink
                    {...item.link}
                    size={'clear'}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                    appearance="nav"
                  />
                </li>
              ))}
          </ul>
        </div>

        <div className="flex items-center justify-end gap-3">
          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/account"
                className="inline-flex items-center rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {user.name || 'Account'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex items-center rounded-full px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground cursor-pointer"
              >
                {loggingOut ? 'Leaving…' : 'Log out'}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background transition-colors hover:bg-[#B84A1A] hover:text-white"
            >
              Sign in
            </Link>
          )}
          <Suspense fallback={<OpenCartButton />}>
            <Cart />
          </Suspense>
        </div>
      </nav>
    </header>
  )
}
