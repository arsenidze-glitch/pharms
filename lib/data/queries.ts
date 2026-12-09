import { brands, categories, products, reviews } from '@/lib/data/catalog'
import { articles, promotions } from '@/lib/data/content'
import type {
  Article,
  Brand,
  Category,
  Product,
  ProductBadge,
  Promotion,
  Review,
  VariantOption,
} from '@/lib/types'

export type CartLine = {
  key: string
  productSlug: string
  variantId?: string
  quantity: number
}

export type ResolvedCartLine = CartLine & {
  product: Product
  variant?: VariantOption
  unitPrice: number
  unitOldPrice?: number
  inStock: boolean
  lineTotal: number
}

export function lineKey(productSlug: string, variantId?: string): string {
  return variantId ? `${productSlug}:${variantId}` : productSlug
}

export function getCategories(): Category[] {
  return categories
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug)
}

export function getBrands(): Brand[] {
  return brands
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((brand) => brand.slug === slug)
}

export function getProducts(): Product[] {
  return products
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs.flatMap((slug) => {
    const product = getProductBySlug(slug)
    return product ? [product] : []
  })
}

export function getProductsByCategory(categorySlug: string, subcategorySlug?: string): Product[] {
  return products.filter(
    (product) =>
      product.categorySlug === categorySlug &&
      (!subcategorySlug || product.subcategorySlug === subcategorySlug),
  )
}

export function getProductsByBrand(brandSlug: string): Product[] {
  return products.filter((product) => product.brandSlug === brandSlug)
}

export function getProductsByBadge(badge: ProductBadge, limit = 8): Product[] {
  return products.filter((product) => product.badges.includes(badge)).slice(0, limit)
}

export function getPopularProducts(limit = 8): Product[] {
  return [...products].sort((a, b) => b.popularity - a.popularity).slice(0, limit)
}

export function getNewProducts(limit = 8): Product[] {
  return [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit)
}

export function getSaleProducts(limit = 8): Product[] {
  return products.filter((product) => product.oldPrice !== undefined || product.badges.includes('sale')).slice(0, limit)
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameSubcategory = products.filter(
    (item) => item.slug !== product.slug && item.subcategorySlug === product.subcategorySlug,
  )
  const sameCategory = products.filter(
    (item) =>
      item.slug !== product.slug &&
      item.categorySlug === product.categorySlug &&
      item.subcategorySlug !== product.subcategorySlug,
  )
  return [...sameSubcategory, ...sameCategory].slice(0, limit)
}

export function getProductReviews(productSlug: string): Review[] {
  return reviews.filter((review) => review.productSlug === productSlug)
}

export function getProductVariant(product: Product, variantId?: string): VariantOption | undefined {
  if (!product.variants?.length) return undefined
  return (
    product.variants.find((variant) => variant.id === variantId) ??
    product.variants.find((variant) => variant.available) ??
    product.variants[0]
  )
}

export function getProductPricing(product: Product, variantId?: string) {
  const variant = getProductVariant(product, variantId)
  return {
    variant,
    price: variant?.price ?? product.price,
    oldPrice: variant ? variant.oldPrice : product.oldPrice,
    inStock: variant ? variant.available : product.inStock,
  }
}

export function searchProducts(query: string, limit = 8): Product[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  return products
    .filter((product) => {
      const brandName = getBrandBySlug(product.brandSlug)?.name ?? ''
      return [product.name, brandName, product.sku, product.summary].some((value) =>
        value.toLowerCase().includes(needle),
      )
    })
    .slice(0, limit)
}

export function searchCategories(query: string): Category[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  return categories.filter((category) => category.name.toLowerCase().includes(needle))
}

export function getPromotions(): Promotion[] {
  return promotions
}

export function getPromotionBySlug(slug: string): Promotion | undefined {
  return promotions.find((promotion) => promotion.slug === slug)
}

export function getArticles(): Article[] {
  return articles
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}

export function resolveCartLines(lines: readonly CartLine[]): ResolvedCartLine[] {
  return lines.flatMap((line) => {
    const product = getProductBySlug(line.productSlug)
    if (!product) return []
    const pricing = getProductPricing(product, line.variantId)
    return [
      {
        ...line,
        product,
        variant: pricing.variant,
        unitPrice: pricing.price,
        unitOldPrice: pricing.oldPrice,
        inStock: pricing.inStock,
        lineTotal: pricing.price * line.quantity,
      },
    ]
  })
}
