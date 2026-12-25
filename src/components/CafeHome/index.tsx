import type { Media as MediaType, Order, Product, User } from '@/payload-types'
import { Media } from '@/components/Media'
import { Price } from '@/components/Price'
import { CafeMotion } from '@/components/CafeExperience/CafeMotion'
import Link from 'next/link'
import React from 'react'

interface CafeHomeProps {
  products: Product[]
  user: User | null
  recentOrders: Order[]
}

const JOURNEY_STEPS = [
  {
    step: '01 · Highland Harvest',
    title: 'Hand-picked ruby cherries at 1,850 meters',
    body: 'Volcanic red soils around Mount Kenya slow down cherry maturation, concentrating complex organic acids and cane-sugar sweetness inside every SL28 and SL34 seed.',
    image: '/images/coffee-cherries.jpg',
    alt: 'Ripe red Arabica coffee cherries growing in Kenyan highlands',
  },
  {
    step: '02 · The Drum Roaster',
    title: 'Listening for the first and second crack',
    body: 'We roast 12 kilograms at a time in cast iron—tracking bean temperature to the second so floral clarity never gets masked by ash or bitterness.',
    image: '/images/roasting-craft.jpg',
    alt: 'Freshly roasted coffee beans cascading into a cast-iron cooling tray',
  },
  {
    step: '03 · Golden Extraction',
    title: 'Dialed in daily for filter and espresso',
    body: 'Whether pulled at 9 bars for syrupy tiger-striped crema or bloomed gently over a ceramic V60, every roast profile is cupped and tested before a single bag is sealed.',
    image: '/images/espresso-pull.jpg',
    alt: 'Golden tiger-striped espresso pulling from a bottomless portafilter',
  },
]

const CAFE_MENU_GROUPS = [
  {
    title: 'Single-Origin Filter',
    items: [
      {
        name: 'Nyeri AA — Kamwangi V60',
        detail: 'Washed SL28 · Blackcurrant, hibiscus tea, cane sugar',
        price: 'KES 580',
      },
      {
        name: 'Kirinyaga Peaberry — Kalita Wave',
        detail: 'Washed SL34 · Blood orange, bergamot, wild honey',
        price: 'KES 620',
      },
      {
        name: '18-Hour Highland Cold Brew',
        detail: 'Slow-steeped dark cocoa finish over crystal ice',
        price: 'KES 540',
      },
    ],
  },
  {
    title: 'Espresso Bar',
    items: [
      {
        name: 'Double Espresso · Kiambu House',
        detail: '1,780 masl · Syrupy dark chocolate & candied peel',
        price: 'KES 380',
      },
      {
        name: 'Cortado',
        detail: 'Equal parts house espresso & textured whole or oat milk',
        price: 'KES 490',
      },
      {
        name: 'Green Cardamom Flat White',
        detail: 'Freshly cracked cardamom pod infused in velvety microfoam',
        price: 'KES 560',
      },
    ],
  },
  {
    title: 'Morning Bakery',
    items: [
      {
        name: 'Brown-Butter Cinnamon Bun',
        detail: 'Laminated brioche baked at 06:30 daily',
        price: 'KES 450',
      },
      {
        name: 'Dark Chocolate & Sea Salt Cookie',
        detail: '70% single-origin Ugandan cacao chunks',
        price: 'KES 390',
      },
    ],
  },
]

const FALLBACK_LOTS = [
  {
    slug: 'nyeri-aa-kamwangi',
    title: 'Nyeri AA — Kamwangi Estate',
    origin: 'Nyeri County · 1,850 masl · Washed SL28',
    notes: 'Blackcurrant · Red Hibiscus · Cane Sugar',
    price: 1800,
    image: '/images/lot-nyeri.jpg',
  },
  {
    slug: 'kiambu-house-espresso',
    title: 'Kiambu House Espresso',
    origin: 'Kiambu Highlands · 1,780 masl · SL28 & Ruiru 11',
    notes: 'Dark Cocoa · Toasted Hazelnut · Orange Peel',
    price: 1600,
    image: '/images/lot-kiambu.jpg',
  },
  {
    slug: 'kirinyaga-peaberry-kii',
    title: 'Kirinyaga Peaberry — Kii Factory',
    origin: 'Kirinyaga · 1,790 masl · Washed Peaberry',
    notes: 'Blood Orange · Bergamot · Wild Honey',
    price: 2000,
    image: '/images/lot-kirinyaga.jpg',
  },
]

function extractExcerpt(description: Product['description']): string {
  try {
    const children = (
      description as { root?: { children?: Array<{ children?: Array<{ text?: string }> }> } }
    )?.root?.children
    if (!Array.isArray(children)) return ''
    for (const block of children) {
      if (Array.isArray(block.children)) {
        const text = block.children.map((c) => c.text || '').join('').trim()
        if (text) return text
      }
    }
  } catch {
    /* ignore */
  }
  return ''
}

export const CafeHome: React.FC<CafeHomeProps> = ({ products, user, recentOrders }) => {
  const fallbackPhotos = ['/images/lot-nyeri.jpg', '/images/lot-kiambu.jpg', '/images/lot-kirinyaga.jpg']

  return (
    <CafeMotion>
      <div className="bg-background text-foreground overflow-x-clip">
        {/* 1. Full-Bleed Architectural Café Hero with GSAP Entrance & Scroll Parallax */}
        <section className="relative min-h-[85vh] w-full overflow-hidden bg-[#141210] text-[#FAF9F6] flex items-end">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-hero-parallax
            src="/images/hero-cafe.jpg"
            alt="Second Crack Coffee roastery bar in Kilimani, Nairobi"
            className="absolute inset-0 h-[112%] w-full object-cover object-center opacity-80 -top-[6%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#110F0D] via-[#110F0D]/45 to-[#110F0D]/20" />

          <div className="relative z-10 container py-16 md:py-24">
            <div className="max-w-3xl space-y-6">
              <h1
                data-hero-stagger
                className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight text-white"
              >
                Coffee roasted to the second crack.
              </h1>

              <p
                data-hero-stagger
                className="max-w-xl text-base sm:text-lg leading-relaxed text-[#E6DFD7]"
              >
                Traceable Kenyan micro-lots from Nyeri, Kiambu, and Kirinyaga. Roasted in 12 kg
                batches every Tuesday and Friday, poured at our tasting bar and dispatched fresh.
              </p>

              <div data-hero-stagger className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center rounded-full bg-[#FAF9F6] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141210] shadow-md transition-all hover:bg-[#B84A1A] hover:text-white"
                >
                  Shop Coffee Lots
                </Link>
                <Link
                  href="#menu"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition-all hover:border-white hover:bg-white/20"
                >
                  View Café Menu
                </Link>
                <Link
                  href="#story"
                  className="inline-flex items-center justify-center rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6D5C3] transition-colors hover:text-white"
                >
                  Our Story &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Customer Orders / Next Roast Drop Bar */}
        <section className="border-b border-border bg-card">
          <div className="container py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {user ? (
              <>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B84A1A]">
                    Welcome back, {user.name || user.email}
                  </span>
                  <span className="text-muted-foreground">
                    {recentOrders.length > 0
                      ? `${recentOrders.length} roast order${recentOrders.length === 1 ? '' : 's'} in your account`
                      : 'Signed in and ready to order fresh lots'}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <Link
                    href="/orders"
                    className="rounded-full bg-foreground px-4 py-2 text-background transition-colors hover:bg-[#B84A1A] hover:text-white"
                  >
                    My Orders ({recentOrders.length})
                  </Link>
                  <Link
                    href="/account"
                    className="rounded-full border border-border px-4 py-2 text-foreground transition-colors hover:bg-secondary"
                  >
                    Account
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B84A1A]">
                    Next Roast Drop
                  </span>
                  <span className="text-muted-foreground">
                    Tuesday 08:00 EAT &middot; Same-day Nairobi delivery on orders before noon
                  </span>
                </div>
                <Link
                  href="/login"
                  className="inline-flex items-center rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-[#B84A1A] hover:text-[#B84A1A] shrink-0"
                >
                  Sign in to order &amp; track &rarr;
                </Link>
              </>
            )}
          </div>
        </section>

        {/* 4. Currently on the Roaster — Live CMS Coffee Lots */}
        <section className="container py-20 md:py-28 space-y-12">
          <div
            data-reveal
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6"
          >
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B84A1A]">
                Harvest 2026 &middot; Small-Batch Roasts
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-foreground">
                Currently on the Roaster
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-[#B84A1A] hover:text-[#B84A1A]"
            >
              View full shop &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {products.length > 0
              ? products.map((product, idx) => {
                  const firstImage =
                    product.gallery?.[0]?.image && typeof product.gallery[0].image === 'object'
                      ? (product.gallery[0].image as MediaType)
                      : product.meta?.image && typeof product.meta.image === 'object'
                        ? (product.meta.image as MediaType)
                        : null

                  const price =
                    typeof product.priceInUSD === 'number' ? product.priceInUSD : undefined
                  const fallbackPhoto = fallbackPhotos[idx % fallbackPhotos.length]

                  return (
                    <Link
                      key={product.id}
                      data-reveal
                      href={`/products/${product.slug}`}
                      className="group flex flex-col space-y-5"
                    >
                      <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-secondary shadow-sm">
                        {firstImage ? (
                          <Media
                            resource={firstImage}
                            fill
                            imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                        ) : (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={fallbackPhoto}
                            alt={product.title}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                        )}
                      </div>

                      <div className="space-y-2.5 px-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-2xl text-foreground group-hover:text-[#B84A1A] transition-colors">
                            {product.title}
                          </h3>
                          {typeof price === 'number' && (
                            <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs font-semibold text-foreground shrink-0">
                              <Price amount={price} as="span" />
                            </span>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                          {extractExcerpt(product.description) ||
                            'Single-origin Kenyan lot roasted light-medium. Choose 250g, 500g, or 1kg whole bean or pour-over grind.'}
                        </p>
                        <div className="pt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-[#B84A1A]">
                          Select bag &amp; order &rarr;
                        </div>
                      </div>
                    </Link>
                  )
                })
              : FALLBACK_LOTS.map((lot) => (
                  <Link
                    key={lot.slug}
                    data-reveal
                    href="/shop"
                    className="group flex flex-col space-y-5"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-secondary shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={lot.image}
                        alt={lot.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="space-y-2 px-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-2xl text-foreground group-hover:text-[#B84A1A] transition-colors">
                          {lot.title}
                        </h3>
                        <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs font-semibold text-foreground">
                          <Price amount={lot.price} as="span" />
                        </span>
                      </div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                        {lot.origin}
                      </p>
                      <p className="text-sm text-muted-foreground">{lot.notes}</p>
                    </div>
                  </Link>
                ))}
          </div>
        </section>

        {/* 5. Full-Bleed Obsidian Section: Cherry-to-Cup Documentary Triptych */}
        <section id="story" className="bg-[#141210] text-[#FAF9F6] py-24 md:py-32">
          <div className="container space-y-12">
            <div data-reveal className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4A359]">
                Seed to Cup &middot; Fall in Love with the Craft
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-white leading-[1.08]">
                Three moments that decide everything in your cup.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {JOURNEY_STEPS.map((item) => (
                <article key={item.step} data-reveal className="space-y-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#1F1B18]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A359]">
                      {item.step}
                    </div>
                    <h3 className="font-serif text-2xl text-white">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#CFC8BF]">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Printed Tasting-Card Café Menu + Vertical Pour-Over Photography */}
        <section id="menu" className="container py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div data-reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-secondary shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/bar-pourover.jpg"
                  alt="Barista pouring hot water into a ceramic V60 pour-over"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-1 text-xs font-mono text-muted-foreground">
                <span>14 KILIMANI RD, NAIROBI</span>
                <span>DAILY 07:00 &ndash; 19:00</span>
              </div>
            </div>

            <div data-reveal className="lg:col-span-7 space-y-12">
              <div className="space-y-3 border-b border-border pb-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B84A1A]">
                  Kilimani Tasting Bar
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-foreground">Café Menu</h2>
                <p className="text-sm text-muted-foreground max-w-lg">
                  Pulled fresh to order on our bar. Take home a 250g bag of anything you taste on
                  filter or espresso.
                </p>
              </div>

              <div className="space-y-10">
                {CAFE_MENU_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {group.title}
                    </h3>
                    <ul className="divide-y divide-border/80 border-t border-b border-border/80">
                      {group.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-baseline justify-between gap-6 py-4"
                        >
                          <div className="space-y-1">
                            <div className="font-serif text-xl text-foreground">{item.name}</div>
                            <div className="text-xs text-muted-foreground">{item.detail}</div>
                          </div>
                          <span className="font-mono text-xs font-medium text-foreground shrink-0">
                            {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center rounded-full bg-foreground px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-[#B84A1A] hover:text-white"
                >
                  Order Bags Online
                </Link>
                {!user && (
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-[#B84A1A] hover:text-[#B84A1A]"
                  >
                    Sign in to Order
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </CafeMotion>
  )
}
