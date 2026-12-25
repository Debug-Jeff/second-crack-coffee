import type { Category, Product, VariantOption, VariantType } from '@/payload-types'
import type { Media } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

type ProductArgs = {
  galleryImage: Media
  metaImage: Media
  variantTypes: VariantType[]
  categories: Category[]
  relatedProducts: Product[]
}

export const productHatData: (args: ProductArgs) => RequiredDataFromCollectionSlug<'products'> = ({
  galleryImage,
  relatedProducts,
  metaImage,
  variantTypes,
  categories,
}) => {
  return {
    meta: {
      title: 'Kiambu House Espresso | Second Crack Coffee',
      image: metaImage,
      description:
        'Washed SL28 & Ruiru 11 from Kiambu highlands (1,780 masl). Syrupy dark cocoa, toasted hazelnut, and orange zest—roasted every Tuesday.',
    },
    _status: 'published',
    layout: [],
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
                text: 'Washed SL28 and Ruiru 11 grown at 1,780 masl in Kiambu County. Balanced for daily espresso and moka pot brewing with tasting notes of dark cocoa, toasted hazelnut, and candied orange peel. Roasted in small 12 kg batches.',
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
    gallery: [{ image: galleryImage }],
    title: 'Kiambu House Espresso (250g)',
    slug: 'kiambu-house-espresso',
    priceInUSDEnabled: true,
    priceInUSD: 1600,
    relatedProducts: relatedProducts,
  }
}
