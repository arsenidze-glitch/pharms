'use client'

import Image from 'next/image'
import Link from 'next/link'
import { X } from 'lucide-react'
import { ProductPrice, ProductRating } from '@/components/store/product-meta'
import { MAX_COMPARE_ITEMS, useStore } from '@/components/store/store-provider'
import { buttonVariants } from '@/components/ui/button'
import { getBrandBySlug, getProductPricing, getProductsBySlugs } from '@/lib/data/queries'

export function CompareTable() {
  const { compare, toggleCompare } = useStore()
  const products = getProductsBySlugs(compare)

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-lg border bg-surface p-8">
        <p className="text-muted-foreground">
          Щоб порівняти товари, натисніть «Порівняти» на картці товару. Можна додати до {MAX_COMPARE_ITEMS} позицій.
        </p>
        <Link href="/catalog" className={buttonVariants()}>
          Перейти до каталогу
        </Link>
      </div>
    )
  }

  return (
    <div className="-mx-4 overflow-x-auto px-4">
      <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
        <caption className="sr-only">Порівняння товарів</caption>
        <thead>
          <tr>
            <th scope="col" className="w-44 border-b p-4 text-left font-mono text-xs uppercase tracking-wide text-muted-foreground">
              Характеристика
            </th>
            {products.map((product) => (
              <th key={product.slug} scope="col" className="border-b p-4 text-left align-top">
                <div className="flex flex-col gap-3">
                  <div className="relative aspect-square w-32 overflow-hidden rounded-md bg-muted">
                    <Image src={product.image} alt="" fill sizes="128px" className="object-contain p-2" />
                  </div>
                  <Link href={`/product/${product.slug}`} className="font-semibold leading-snug hover:text-primary">
                    {product.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleCompare(product.slug)}
                    className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    Прибрати
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <CompareRow label="Бренд">
            {products.map((product) => (
              <td key={product.slug}>{getBrandBySlug(product.brandSlug)?.name}</td>
            ))}
          </CompareRow>
          <CompareRow label="Країна бренду">
            {products.map((product) => (
              <td key={product.slug}>{getBrandBySlug(product.brandSlug)?.country}</td>
            ))}
          </CompareRow>
          <CompareRow label="Ціна">
            {products.map((product) => {
              const pricing = getProductPricing(product)
              return (
                <td key={product.slug}>
                  <ProductPrice price={pricing.price} oldPrice={pricing.oldPrice} />
                </td>
              )
            })}
          </CompareRow>
          <CompareRow label="Рейтинг">
            {products.map((product) => (
              <td key={product.slug}>
                <ProductRating rating={product.rating} reviewsCount={product.reviewsCount} />
              </td>
            ))}
          </CompareRow>
          <CompareRow label="Наявність">
            {products.map((product) => {
              const pricing = getProductPricing(product)
              return (
                <td key={product.slug} className={pricing.inStock ? 'text-primary' : 'text-muted-foreground'}>
                  {pricing.inStock ? 'В наявності' : 'Немає в наявності'}
                </td>
              )
            })}
          </CompareRow>
          <CompareRow label="Рецепт">
            {products.map((product) => (
              <td key={product.slug}>{product.prescription ? 'Потрібен' : 'Не потрібен'}</td>
            ))}
          </CompareRow>
          <CompareRow label="Ключові переваги">
            {products.map((product) => (
              <td key={product.slug}>
                <ul className="flex flex-col gap-1.5 text-muted-foreground">
                  {product.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </td>
            ))}
          </CompareRow>
        </tbody>
      </table>
    </div>
  )
}

function CompareRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr>
      <th scope="row" className="border-b p-4 text-left font-medium text-muted-foreground align-top">
        {label}
      </th>
      {children}
    </tr>
  )
}
