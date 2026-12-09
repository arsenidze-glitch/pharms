'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, Scale, ShoppingBag } from 'lucide-react'
import { QuantityStepper } from '@/components/store/quantity-stepper'
import { ProductBadges, ProductPrice, ProductRating } from '@/components/store/product-meta'
import { useStore } from '@/components/store/store-provider'
import { buttonVariants } from '@/components/ui/button'
import { getBrandBySlug, getProductPricing, lineKey } from '@/lib/data/queries'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { cart, addToCart, setCartQuantity, isFavorite, toggleFavorite, isInCompare, toggleCompare } = useStore()

  const pricing = getProductPricing(product)
  const variantId = pricing.variant?.id
  const key = lineKey(product.slug, variantId)
  const quantityInCart = cart.find((line) => line.key === key)?.quantity ?? 0
  const brandName = getBrandBySlug(product.brandSlug)?.name
  const favorite = isFavorite(product.slug)
  const compared = isInCompare(product.slug)

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-lg border bg-surface transition-shadow hover:shadow-md',
        className,
      )}
    >
      <div className="relative aspect-square bg-muted">
        <Link href={`/product/${product.slug}`} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 70vw"
            className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <ProductBadges badges={product.badges} prescription={product.prescription} className="absolute left-3 top-3" />
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleFavorite(product.slug)}
            aria-pressed={favorite}
            aria-label={favorite ? 'Прибрати з обраного' : 'Додати в обране'}
            className="grid size-9 place-items-center rounded-full bg-surface shadow-sm transition-colors hover:text-accent"
          >
            <Heart className={cn('size-4', favorite && 'fill-accent text-accent')} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.slug)}
            aria-pressed={compared}
            aria-label={compared ? 'Прибрати з порівняння' : 'Додати до порівняння'}
            className={cn(
              'grid size-9 place-items-center rounded-full bg-surface shadow-sm transition-colors hover:text-primary',
              compared && 'text-primary',
            )}
          >
            <Scale className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{brandName}</p>
          <p className="font-mono text-xs text-muted-foreground">{product.sku}</p>
        </div>
        <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-medium leading-snug">
          <Link href={`/product/${product.slug}`} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <ProductRating rating={product.rating} reviewsCount={product.reviewsCount} className="text-xs" />

        <div className="mt-auto flex flex-col gap-3 pt-2">
          <ProductPrice price={pricing.price} oldPrice={pricing.oldPrice} />
          <p className="flex items-center gap-2 text-xs font-medium">
            <span
              aria-hidden="true"
              className={cn('size-1.5 rounded-full', pricing.inStock ? 'bg-primary' : 'bg-muted-foreground')}
            />
            <span className={pricing.inStock ? 'text-primary' : 'text-muted-foreground'}>
              {pricing.inStock ? 'В наявності' : 'Немає в наявності'}
            </span>
          </p>

          {!pricing.inStock ? (
            <Link href={`/product/${product.slug}`} className={buttonVariants({ variant: 'outline', className: 'h-10 w-full' })}>
              Деталі товару
            </Link>
          ) : quantityInCart > 0 ? (
            <QuantityStepper
              label={`Кількість: ${product.name}`}
              value={quantityInCart}
              onChange={(quantity) => setCartQuantity(key, quantity)}
              className="w-full justify-between"
            />
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product.slug, variantId)}
              className={buttonVariants({ className: 'h-10 w-full gap-2' })}
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              У кошик
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
