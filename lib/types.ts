export type ProductBadge = 'sale' | 'new' | 'hit'

export type Subcategory = {
  slug: string
  name: string
}

export type Category = {
  slug: string
  name: string
  description: string
  image: string
  subcategories: Subcategory[]
}

export type Brand = {
  slug: string
  name: string
  country: string
  description: string
}

export type VariantOption = {
  id: string
  label: string
  price: number
  oldPrice?: number
  available: boolean
}

export type ProductSpecGroup = {
  group: string
  items: { label: string; value: string }[]
}

export type Product = {
  slug: string
  name: string
  brandSlug: string
  sku: string
  categorySlug: string
  subcategorySlug: string
  price: number
  oldPrice?: number
  rating: number
  reviewsCount: number
  /** Count of reviews per star, index 0 = 5 stars ... index 4 = 1 star. */
  ratingDistribution: [number, number, number, number, number]
  image: string
  summary: string
  description: string
  badges: ProductBadge[]
  inStock: boolean
  prescription: boolean
  variantLabel?: string
  variants?: VariantOption[]
  highlights: string[]
  specs: ProductSpecGroup[]
  bundleWith?: string[]
  createdAt: string
  popularity: number
}

export type Review = {
  id: string
  productSlug: string
  author: string
  rating: number
  publishedAt: string
  text: string
}

export type Promotion = {
  slug: string
  title: string
  description: string
  image: string
  label: string
  endsAt: string
  categorySlug: string
}

export type Article = {
  slug: string
  title: string
  excerpt: string
  image: string
  tag: string
  publishedAt: string
  readMinutes: number
  body: string[]
}

export type FaqItem = {
  question: string
  answer: string
}
