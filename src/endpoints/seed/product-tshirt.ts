import type { Category, Media, Product, VariantOption, VariantType } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

type ProductArgs = {
  galleryImages: NonNullable<Product['gallery']>
  metaImage: Media
  contentImage: Media
  variantTypes: VariantType[]
  categories: Category[]
  relatedProducts: Product[]
}

export const productTshirtData: (
  args: ProductArgs,
) => RequiredDataFromCollectionSlug<'products'> = ({
  galleryImages,
  relatedProducts,
  metaImage,
  contentImage,
  variantTypes,
  categories,
}) => {
  return {
    enableVariants: true,
    variantTypes: variantTypes,
    inventory: 0,
    meta: {
      title: 'Nyeri AA — Kamwangi Estate | Second Crack Coffee',
      image: metaImage,
      description:
        'Washed SL28 & SL34 grown at 1,850 masl in Nyeri County, Kenya. Bright blackcurrant, red hibiscus, and cane sugar finish.',
    },
    _status: 'published',
    layout: [
      {
        blockType: 'mediaBlock',
        media: contentImage,
      },
      {
        blockType: 'content',
        columns: [
          {
            size: 'half',
            richText: {
              root: {
                children: [
                  {
                    children: [
                      {
                        detail: 0,
                        format: 0,
                        mode: 'normal',
                        style: '',
                        text: 'Origin: Kamwangi Washing Station, Nyeri County, Kenya · Elevation: 1,850 masl · Varietals: SL28, SL34 · Process: Fully Washed, raised-bed sun dried.',
                        type: 'text',
                        version: 1,
                      },
                    ],
                    direction: null,
                    format: '',
                    indent: 0,
                    type: 'paragraph',
                    version: 1,
                    textFormat: 0,
                    textStyle: '',
                  },
                ],
                direction: null,
                format: '',
                indent: 0,
                type: 'root',
                version: 1,
              },
            },
          },
          {
            size: 'half',
            richText: {
              root: {
                children: [
                  {
                    children: [
                      {
                        detail: 0,
                        format: 0,
                        mode: 'normal',
                        style: '',
                        text: 'Recommended Brew: V60 pour-over at 93°C (15g coffee to 250ml water, 2:45 total drawdown) or bright single-origin espresso.',
                        type: 'text',
                        version: 1,
                      },
                    ],
                    direction: null,
                    format: '',
                    indent: 0,
                    type: 'paragraph',
                    version: 1,
                    textFormat: 0,
                    textStyle: '',
                  },
                ],
                direction: null,
                format: '',
                indent: 0,
                type: 'root',
                version: 1,
              },
            },
          },
        ],
      },
    ],
    categories: categories,
    description: {
      root: {
        children: [
          {
            children: [
              {
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: 'Single-origin Nyeri AA micro-lot roasted light-medium for clarity and sweetness. Expect juicy blackcurrant, hibiscus tea, and brown sugar in the cup. Select your bag weight and grind below—roasted within 48 hours of dispatch.',
                type: 'text',
                version: 1,
              },
            ],
            direction: null,
            format: '',
            indent: 0,
            type: 'paragraph',
            version: 1,
            textFormat: 0,
            textStyle: '',
          },
        ],
        direction: null,
        format: '',
        indent: 0,
        type: 'root',
        version: 1,
      },
    },
    gallery: galleryImages,
    title: 'Nyeri AA — Kamwangi Estate',
    slug: 'nyeri-aa-kamwangi',
    priceInUSDEnabled: true,
    priceInUSD: 1800,
    relatedProducts: relatedProducts,
  }
}

type ProductVariantArgs = {
  product: Product
  variantOptions: VariantOption[]
  inventory?: number
  priceInUSD?: number
}

export const productTshirtVariant: (
  args: ProductVariantArgs,
) => RequiredDataFromCollectionSlug<'variants'> = ({
  product,
  variantOptions,
  inventory = 48,
  priceInUSD = 1800,
}) => {
  return {
    product: product,
    options: variantOptions,
    inventory,
    priceInUSDEnabled: true,
    priceInUSD,
    _status: 'published',
  }
}
