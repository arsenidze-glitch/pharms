import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ProductBadges, ProductPrice, ProductRating } from '@/components/store/product-meta'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { ProductGrid } from '@/components/store/product-grid'
import { ProductPurchase } from '@/components/product/product-purchase'
import { ProductReviews } from '@/components/product/product-reviews'
import { ViewTracker } from '@/components/product/view-tracker'
import { SectionHeading } from '@/components/store/section-heading'
import {
  getBrandBySlug,
  getCategoryBySlug,
  getProductBySlug,
  getProductPricing,
  getProductReviews,
  getProducts,
  getRelatedProducts,
} from '@/lib/data/queries'
import { siteConfig } from '@/lib/site'

type ProductPageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: 'Товар не знайдено' }
  return {
    title: product.name,
    description: product.summary,
    openGraph: { images: [product.image] },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const brand = getBrandBySlug(product.brandSlug)
  const category = getCategoryBySlug(product.categorySlug)
  const subcategory = category?.subcategories.find((item) => item.slug === product.subcategorySlug)
  const pricing = getProductPricing(product)
  const reviews = getProductReviews(product.slug)
  const related = getRelatedProducts(product)
  const descriptionParagraphs = product.description.split('\n').filter(Boolean)

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    image: `${siteConfig.url}${product.image}`,
    description: product.summary,
    brand: brand ? { '@type': 'Brand', name: brand.name } : undefined,
    aggregateRating:
      product.reviewsCount > 0
        ? { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.reviewsCount }
        : undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'UAH',
      price: pricing.price,
      availability: pricing.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `${siteConfig.url}/product/${product.slug}`,
    },
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 py-8 lg:py-12">
      <ViewTracker productSlug={product.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <Breadcrumbs
        items={[
          ...(category ? [{ label: category.name, href: `/catalog/${category.slug}` }] : []),
          ...(subcategory && category
            ? [{ label: subcategory.name, href: `/catalog/${category.slug}?sub=${subcategory.slug}` }]
            : []),
          { label: product.name },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted lg:sticky lg:top-40 lg:self-start">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-8"
          />
          <ProductBadges badges={product.badges} prescription={product.prescription} className="absolute left-4 top-4" />
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{brand?.name}</p>
            <h1 className="text-balance text-2xl font-semibold leading-snug sm:text-3xl">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <ProductRating rating={product.rating} reviewsCount={product.reviewsCount} />
              <span className="font-mono text-xs text-muted-foreground">Артикул {product.sku}</span>
            </div>
          </div>

          <p className="leading-relaxed text-muted-foreground">{product.summary}</p>

          <ProductPrice price={pricing.price} oldPrice={pricing.oldPrice} className="text-base" />

          <ProductPurchase product={product} />

          {product.prescription && (
            <p className="rounded-md border border-accent/40 bg-accent/10 p-4 text-sm leading-relaxed">
              Цей препарат відпускається лише за рецептом. Рецепт можна завантажити під час оформлення або пред’явити у
              відділенні.
            </p>
          )}

          {product.highlights.length > 0 && (
            <ul className="flex flex-col gap-2.5 border-t pt-6 text-sm">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <section aria-label="Опис і характеристики" className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-5">
          <h2 className="text-xl font-semibold">Опис</h2>
          <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            {descriptionParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-semibold">Характеристики</h2>
          {product.specs.map((group) => (
            <div key={group.group} className="flex flex-col gap-2">
              <h3 className="font-mono text-xs uppercase tracking-wide text-muted-foreground">{group.group}</h3>
              <dl className="divide-y rounded-lg border bg-surface text-sm">
                {group.items.map((item) => (
                  <div key={item.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 px-4 py-3">
                    <dt className="text-muted-foreground">{item.label}</dt>
                    <dd className="font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Відгуки" className="flex flex-col gap-6">
        <SectionHeading eyebrow="Відгуки" title="Що кажуть покупці" />
        <ProductReviews product={product} reviews={reviews} />
      </section>

      {related.length > 0 && (
        <section aria-label="Схожі товари" className="flex flex-col gap-6">
          <SectionHeading eyebrow="Також цікаво" title="Схожі товари" />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}
