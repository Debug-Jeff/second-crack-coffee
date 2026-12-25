import type { CollectionSlug, GlobalSlug, Payload, PayloadRequest, File } from 'payload'

import { contactFormData } from './contact-form'
import { contactPageData } from './contact-page'
import { productHatData } from './product-hat'
import { productTshirtData, productTshirtVariant } from './product-tshirt'
import { homePageData } from './home'
import { imageHatData } from './image-hat'
import { imageTshirtBlackData } from './image-tshirt-black'
import { imageTshirtWhiteData } from './image-tshirt-white'
import { imageHero1Data } from './image-hero-1'
import { generateSecondCrackSeedMedia } from './coffee-art'
import { Address, Transaction, VariantOption } from '@/payload-types'

const collections: CollectionSlug[] = [
  'categories',
  'media',
  'pages',
  'products',
  'forms',
  'form-submissions',
  'variants',
  'variantOptions',
  'variantTypes',
  'carts',
  'transactions',
  'addresses',
  'orders',
]

const categories = ['Single Origin', 'Espresso Blends', 'Brew Gear']

const sizeVariantOptions = [
  { label: '250g Bag', value: '250g' },
  { label: '500g Bag', value: '500g' },
  { label: '1kg Roaster Bag', value: '1kg' },
  { label: 'Tasting Trio (3×100g)', value: 'trio' },
]

const colorVariantOptions = [
  { label: 'Whole Bean', value: 'whole-bean' },
  { label: 'Pour-Over Grind', value: 'pour-over' },
]

const globals = ['header', 'footer'] as const satisfies GlobalSlug[]

const baseAddressUSData: Transaction['billingAddress'] = {
  title: 'Mx.',
  firstName: 'Amina',
  lastName: 'Wanjiku',
  phone: '+254712345678',
  company: 'Second Crack Tasting Bar',
  addressLine1: '14 Kilimani Road',
  addressLine2: 'Suite 2B',
  city: 'Nairobi',
  state: 'Nairobi',
  postalCode: '00100',
  country: 'KE',
}

const baseAddressUKData: Transaction['billingAddress'] = {
  title: 'Mr.',
  firstName: 'David',
  lastName: 'Kamau',
  phone: '+254722111222',
  addressLine1: '8 Westlands Lane',
  city: 'Nairobi',
  postalCode: '00800',
  country: 'KE',
}

// Next.js revalidation errors are normal when seeding the database without a server running
// i.e. running `yarn seed` locally instead of using the admin UI within an active app
// The app is not running to revalidate the pages and so the API routes are not available
// These error messages can be ignored: `Error hitting revalidate route for...`
export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Seeding database...')

  // we need to clear the media directory before seeding
  // as well as the collections and globals
  // this is because while `yarn seed` drops the database
  // the custom `/api/seed` endpoint does not
  payload.logger.info(`— Clearing collections and globals...`)

  // clear the database
  await Promise.all(
    globals.map((global) =>
      payload.updateGlobal({
        slug: global,
        data: {
          navItems: [],
        },
        depth: 0,
        context: {
          disableRevalidate: true,
        },
        overrideAccess: true,
      }),
    ),
  )

  for (const collection of collections) {
    await payload.db.deleteMany({ collection, req, where: {} })
    if (payload.collections[collection].config.versions) {
      await payload.db.deleteVersions({ collection, req, where: {} })
    }
  }

  payload.logger.info(`— Seeding customer and customer data...`)

  await payload.delete({
    collection: 'users',
    depth: 0,
    where: {
      email: {
        in: ['customer@secondcrack.demo', 'admin@secondcrack.demo', 'customer@example.com'],
      },
    },
    overrideAccess: true,
  })

  await payload.create({
    collection: 'users',
    data: {
      name: 'Roastery Manager (Demo)',
      email: 'admin@secondcrack.demo',
      password: 'SecondCrack2026!',
      roles: ['admin'],
    },
    overrideAccess: true,
  })

  payload.logger.info(`— Generating bespoke Second Crack coffee packaging media...`)

  const {
    espressoBag: imageHatBuffer,
    nyeriDarkBag: imageTshirtBlackBuffer,
    nyeriLightBag: imageTshirtWhiteBuffer,
    kirinyagaBag: imageKirinyagaBuffer,
    heroBanner: heroBuffer,
  } = await generateSecondCrackSeedMedia()

  const [
    customer,
    imageHat,
    imageTshirtBlack,
    imageTshirtWhite,
    imageKirinyaga,
    imageHero,
    accessoriesCategory,
    tshirtsCategory,
    hatsCategory,
  ] = await Promise.all([
    payload.create({
      collection: 'users',
      data: {
        name: 'Amina Wanjiku',
        email: 'customer@secondcrack.demo',
        password: 'SecondCrack2026!',
        roles: ['customer'],
      },
      overrideAccess: true,
    }),
    payload.create({
      collection: 'media',
      data: { alt: 'Kiambu House Espresso 250g bag beside fluted espresso glass' },
      file: imageHatBuffer,
      overrideAccess: true,
    }),
    payload.create({
      collection: 'media',
      data: { alt: 'Nyeri AA Kamwangi Estate matte charcoal coffee bag on travertine' },
      file: imageTshirtBlackBuffer,
      overrideAccess: true,
    }),
    payload.create({
      collection: 'media',
      data: { alt: 'Pour-over ceramic V60 blooming Nyeri AA coffee' },
      file: imageTshirtWhiteBuffer,
      overrideAccess: true,
    }),
    payload.create({
      collection: 'media',
      data: { alt: 'Kirinyaga Peaberry sage-olive craft coffee bag on limestone' },
      file: imageKirinyagaBuffer,
      overrideAccess: true,
    }),
    payload.create({
      collection: 'media',
      data: { alt: 'Second Crack Coffee Kilimani espresso bar in afternoon sunlight' },
      file: heroBuffer,
      overrideAccess: true,
    }),
    ...categories.map((category) =>
      payload.create({
        collection: 'categories',
        data: {
          title: category,
          slug: category,
        },
        overrideAccess: true,
      }),
    ),
  ])

  payload.logger.info(`— Seeding variant types and options...`)

  const sizeVariantType = await payload.create({
    collection: 'variantTypes',
    data: {
      name: 'bag-size',
      label: 'Bag Size',
    },
    overrideAccess: true,
  })

  const sizeVariantOptionsResults: VariantOption[] = []

  for (const option of sizeVariantOptions) {
    const result = await payload.create({
      collection: 'variantOptions',
      data: {
        ...option,
        variantType: sizeVariantType.id,
      },
      overrideAccess: true,
    })
    sizeVariantOptionsResults.push(result)
  }

  const [small, medium, large, xlarge] = sizeVariantOptionsResults

  const colorVariantType = await payload.create({
    collection: 'variantTypes',
    data: {
      name: 'grind',
      label: 'Grind',
    },
    overrideAccess: true,
  })

  const [black, white] = await Promise.all(
    colorVariantOptions.map((option) => {
      return payload.create({
        collection: 'variantOptions',
        data: {
          ...option,
          variantType: colorVariantType.id,
        },
        overrideAccess: true,
      })
    }),
  )

  payload.logger.info(`— Seeding products...`)

  const productHat = await payload.create({
    collection: 'products',
    depth: 0,
    data: productHatData({
      galleryImage: imageHat,
      metaImage: imageHat,
      variantTypes: [colorVariantType],
      categories: [tshirtsCategory],
      relatedProducts: [],
    }),
    overrideAccess: true,
  })

  const productKirinyaga = await payload.create({
    collection: 'products',
    depth: 0,
    data: {
      _status: 'published',
      title: 'Kirinyaga Peaberry — Kii Factory',
      slug: 'kirinyaga-peaberry-kii',
      priceInUSDEnabled: true,
      priceInUSD: 2000,
      inventory: 36,
      categories: [accessoriesCategory],
      gallery: [{ image: imageKirinyaga }],
      layout: [],
      relatedProducts: [productHat],
      meta: {
        title: 'Kirinyaga Peaberry — Kii Factory | Second Crack Coffee',
        image: imageKirinyaga,
        description:
          'Washed peaberry micro-lot from Kii Factory in Kirinyaga (1,790 masl). Bright blood orange, bergamot, and wild honey.',
      },
      description: {
        root: {
          type: 'root',
          direction: null,
          format: '',
          indent: 0,
          version: 1,
          children: [
            {
              type: 'paragraph',
              direction: null,
              format: '',
              indent: 0,
              version: 1,
              textFormat: 0,
              textStyle: '',
              children: [
                {
                  type: 'text',
                  detail: 0,
                  format: 0,
                  mode: 'normal',
                  style: '',
                  version: 1,
                  text: 'Dense single-seed peaberries harvested along the Kii River in Kirinyaga at 1,790 masl. Washed in crisp glacial meltwater and dried on raised beds for sparkling blood orange, bergamot tea, and wild honey sweetness.',
                },
              ],
            },
          ],
        },
      },
    },
    overrideAccess: true,
  })

  const productTshirt = await payload.create({
    collection: 'products',
    depth: 0,
    data: productTshirtData({
      galleryImages: [
        { image: imageTshirtBlack, variantOption: black },
        { image: imageTshirtWhite, variantOption: white },
      ],
      metaImage: imageTshirtBlack,
      contentImage: imageHero,
      variantTypes: [colorVariantType, sizeVariantType],
      categories: [accessoriesCategory],
      relatedProducts: [productHat, productKirinyaga],
    }),
    overrideAccess: true,
  })

  let hoodieID: number | string = productTshirt.id

  if (payload.db.defaultIDType === 'text') {
    hoodieID = `"${hoodieID}"`
  }

  const [
    smallTshirtHoodieVariant,
    mediumTshirtHoodieVariant,
    largeTshirtHoodieVariant,
    xlargeTshirtHoodieVariant,
  ] = await Promise.all(
    [small, medium, large, xlarge].map((variantOption) =>
      payload.create({
        collection: 'variants',
        depth: 0,
        data: productTshirtVariant({
          product: productTshirt,
          variantOptions: [variantOption, white],
        }),
        overrideAccess: true,
      }),
    ),
  )

  await Promise.all(
    [small, medium, large, xlarge].map((variantOption) =>
      payload.create({
        collection: 'variants',
        depth: 0,
        data: productTshirtVariant({
          product: productTshirt,
          variantOptions: [variantOption, black],
          ...(variantOption.value === 'medium' ? { inventory: 0 } : {}),
        }),
        overrideAccess: true,
      }),
    ),
  )

  payload.logger.info(`— Seeding contact form...`)

  const contactForm = await payload.create({
    collection: 'forms',
    depth: 0,
    data: contactFormData(),
    overrideAccess: true,
  })

  payload.logger.info(`— Seeding pages...`)

  const [_, contactPage] = await Promise.all([
    payload.create({
      collection: 'pages',
      depth: 0,
      data: homePageData({
        contentImage: imageHero,
        metaImage: imageHat,
      }),
      overrideAccess: true,
    }),
    payload.create({
      collection: 'pages',
      depth: 0,
      data: contactPageData({
        contactForm: contactForm,
      }),
      overrideAccess: true,
    }),
  ])

  payload.logger.info(`— Seeding addresses...`)

  const customerUSAddress = await payload.create({
    collection: 'addresses',
    depth: 0,
    data: {
      customer: customer.id,
      ...(baseAddressUSData as Address),
    },
    overrideAccess: true,
  })

  const customerUKAddress = await payload.create({
    collection: 'addresses',
    depth: 0,
    data: {
      customer: customer.id,
      ...(baseAddressUKData as Address),
    },
    overrideAccess: true,
  })

  payload.logger.info(`— Seeding transactions...`)

  const pendingTransaction = await payload.create({
    collection: 'transactions',
    data: {
      currency: 'USD',
      customer: customer.id,
      paymentMethod: 'stripe',
      stripe: {
        customerID: 'cus_123',
        paymentIntentID: 'pi_123',
      },
      status: 'pending',
      billingAddress: baseAddressUSData,
    },
    overrideAccess: true,
  })

  const succeededTransaction = await payload.create({
    collection: 'transactions',
    data: {
      currency: 'USD',
      customer: customer.id,
      paymentMethod: 'stripe',
      stripe: {
        customerID: 'cus_123',
        paymentIntentID: 'pi_123',
      },
      status: 'succeeded',
      billingAddress: baseAddressUSData,
    },
    overrideAccess: true,
  })

  let succeededTransactionID: number | string = succeededTransaction.id

  if (payload.db.defaultIDType === 'text') {
    succeededTransactionID = `"${succeededTransactionID}"`
  }

  payload.logger.info(`— Seeding carts...`)

  // This cart is open as it's created now
  const openCart = await payload.create({
    collection: 'carts',
    data: {
      customer: customer.id,
      currency: 'USD',
      items: [
        {
          product: productTshirt.id,
          variant: mediumTshirtHoodieVariant.id,
          quantity: 1,
        },
      ],
    },
    overrideAccess: true,
  })

  const oldTimestamp = new Date('2023-01-01T00:00:00Z').toISOString()

  // Cart is abandoned because it was created long in the past
  const abandonedCart = await payload.create({
    collection: 'carts',
    data: {
      currency: 'USD',
      createdAt: oldTimestamp,
      items: [
        {
          product: productHat.id,
          quantity: 1,
        },
      ],
    },
    overrideAccess: true,
  })

  // Cart is purchased because it has a purchasedAt date
  const completedCart = await payload.create({
    collection: 'carts',
    data: {
      customer: customer.id,
      currency: 'USD',
      purchasedAt: new Date().toISOString(),
      subtotal: 7499,
      items: [
        {
          product: productTshirt.id,
          variant: smallTshirtHoodieVariant.id,
          quantity: 1,
        },
        {
          product: productTshirt.id,
          variant: mediumTshirtHoodieVariant.id,
          quantity: 1,
        },
      ],
    },
    overrideAccess: true,
  })

  let completedCartID: number | string = completedCart.id

  if (payload.db.defaultIDType === 'text') {
    completedCartID = `"${completedCartID}"`
  }

  payload.logger.info(`— Seeding orders...`)

  const orderInCompleted = await payload.create({
    collection: 'orders',
    data: {
      amount: 7499,
      currency: 'USD',
      customer: customer.id,
      shippingAddress: baseAddressUSData,
      items: [
        {
          product: productTshirt.id,
          variant: smallTshirtHoodieVariant.id,
          quantity: 1,
        },
        {
          product: productTshirt.id,
          variant: mediumTshirtHoodieVariant.id,
          quantity: 1,
        },
      ],
      status: 'completed',
      transactions: [succeededTransaction.id],
    },
    overrideAccess: true,
  })

  const orderInProcessing = await payload.create({
    collection: 'orders',
    data: {
      amount: 7499,
      currency: 'USD',
      customer: customer.id,
      shippingAddress: baseAddressUSData,
      items: [
        {
          product: productTshirt.id,
          variant: smallTshirtHoodieVariant.id,
          quantity: 1,
        },
        {
          product: productTshirt.id,
          variant: mediumTshirtHoodieVariant.id,
          quantity: 1,
        },
      ],
      status: 'processing',
      transactions: [succeededTransaction.id],
    },
    overrideAccess: true,
  })

  payload.logger.info(`— Seeding globals...`)

  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Coffee',
              url: '/shop',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Café Menu',
              url: '/#menu',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Our Story',
              url: '/#story',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Orders',
              url: '/orders',
            },
          },
        ],
      },
      overrideAccess: true,
    }),
    payload.updateGlobal({
      slug: 'footer',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Shop Coffee',
              url: '/shop',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Café Menu',
              url: '/#menu',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Our Story',
              url: '/#story',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Find My Order',
              url: '/find-order',
            },
          },
        ],
      },
      overrideAccess: true,
    }),
  ])

  payload.logger.info('Seeded database successfully!')
}

async function fetchFileByURL(url: string): Promise<File> {
  const res = await fetch(url, {
    credentials: 'include',
    method: 'GET',
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch file from ${url}, status: ${res.status}`)
  }

  const data = await res.arrayBuffer()

  return {
    name: url.split('/').pop() || `file-${Date.now()}`,
    data: Buffer.from(data),
    mimetype: `image/${url.split('.').pop()}`,
    size: data.byteLength,
  }
}
