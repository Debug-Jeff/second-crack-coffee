import type { Metadata } from 'next'
import type { Order, Product, User } from '@/payload-types'
import { CafeHome } from '@/components/CafeHome'
import configPromise from '@payload-config'
import { headers as getHeaders } from 'next/headers'
import { getPayload } from 'payload'
import React from 'react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Second Crack Coffee — Kilimani Roastery, Café Menu & Online Shop',
  description:
    'Small-batch Kenyan coffee roasted to order in Nairobi. Explore our Kilimani café menu, story, and single-origin coffee bags.',
}

export default async function HomePage() {
  let products: Product[] = []
  let user: User | null = null
  let recentOrders: Order[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const headers = await getHeaders()

    const [productsRes, authRes] = await Promise.all([
      payload.find({
        collection: 'products',
        draft: false,
        limit: 6,
        overrideAccess: true,
        where: {
          _status: {
            equals: 'published',
          },
        },
      }),
      payload.auth({ headers }).catch(() => ({ user: null })),
    ])

    products = productsRes.docs
    user = (authRes.user as User | null) || null

    if (user?.id) {
      const ordersRes = await payload.find({
        collection: 'orders',
        limit: 5,
        overrideAccess: false,
        user,
        where: {
          customer: {
            equals: user.id,
          },
        },
      })
      recentOrders = ordersRes.docs
    }
  } catch {
    /* Graceful fallback before DB is seeded */
  }

  return <CafeHome products={products} user={user} recentOrders={recentOrders} />
}
