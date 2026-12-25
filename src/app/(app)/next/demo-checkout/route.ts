import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

export async function POST(request: Request): Promise<Response> {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === 'false') {
    return Response.json({ error: 'Demo checkout is disabled.' }, { status: 403 })
  }

  try {
    const payload = await getPayload({ config })
    const requestHeaders = await headers()
    const { user } = await payload.auth({ headers: requestHeaders })

    const body = (await request.json()) as {
      customerEmail?: string
      shippingAddress?: Record<string, unknown>
      items?: Array<{
        product: number | string
        variant?: number | string | null
        quantity: number
      }>
      amount?: number
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return Response.json({ error: 'Cart is empty.' }, { status: 400 })
    }

    const normalizedItems = body.items.map((item) => ({
      product: Number(item.product),
      ...(item.variant ? { variant: Number(item.variant) } : {}),
      quantity: Math.max(1, Number(item.quantity) || 1),
    }))

    const order = await payload.create({
      collection: 'orders',
      overrideAccess: true,
      data: {
        status: 'processing',
        currency: 'USD',
        amount: typeof body.amount === 'number' ? body.amount : 0,
        customerEmail: user?.email || body.customerEmail || 'guest@secondcrack.demo',
        ...(user?.id ? { customer: Number(user.id) } : {}),
        ...(body.shippingAddress ? { shippingAddress: body.shippingAddress as any } : {}),
        items: normalizedItems,
      },
    })

    return Response.json({
      id: order.id,
      accessToken: order.accessToken,
      status: order.status,
    })
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : 'Failed to create demo order.' },
      { status: 500 },
    )
  }
}
