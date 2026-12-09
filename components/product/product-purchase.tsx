'use client'

import { Heart, Scale, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { QuantityStepper } from '@/components/store/quantity-stepper'
import { MAX_QUANTITY, useStore } from '@/components/store/store-provider'
import { buttonVariants } from '@/components/ui/button'
import { getProductPricing, getProductVariant, lineKey } from '@/lib/data/queries'
import { formatPrice } from '@/lib/format'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductPurchase({ product }: { product: Product }) {
  const { cart, addToCart, isFavorite, toggleFavorite, isInCompare, toggleCompare } = useStore()
  const [selectedVariantId, setSelectedVariantId] = useState(() => getProductVariant(product)?.id)
  const [quantity, setQuantity] = useState(1)

  const pricing = getProductPricing(product, selectedVariantId)
  const variantId = pricing.variant?.id
  const key = lineKey(product.slug, variantId)
  const inCart = cart.find((line) => line.key === key)?.quantity ?? 0
  const favorite = isFavorite(product.slug)
  const compared = isInCompare(product.slug)

  return (
    <div className="flex flex-col gap-5 border-t pt-6">
      {product.variants && product.variants.length > 0 && (
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm font-medium">{product.variantLabel ?? 'Варіант'}</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const isSelected = variant.id === variantId
              return (
                <label
                  key={variant.id}
                  className={cn(
                    'flex cursor-pointer flex-col rounded-md border bg-surface px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                    isSelected && 'border-primary bg-primary/5',
                    !variant.available && 'cursor-not-allowed opacity-50',
                  )}
                >
                  <input
                    type="radio"
                    name={`variant-${product.slug}`}
                    value={variant.id}
                    checked={isSelected}
                    disabled={!variant.available}
                    onChange={() => setSelectedVariantId(variant.id)}
                    className="sr-only"
                  />
                  <span className="font-medium">{variant.label}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {formatPrice(variant.price)}
                    {!variant.available && ' · немає в наявності'}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <QuantityStepper
          label="Кількість товару"
          value={quantity}
          onChange={(next) => setQuantity(Math.min(MAX_QUANTITY, Math.max(1, next)))}
          disabled={!pricing.inStock}
        />
        <button
          type="button"
          disabled={!pricing.inStock}
          onClick={() => addToCart(product.slug, variantId, quantity)}
          className={buttonVariants({ size: 'lg', className: 'h-12 flex-1 gap-2 sm:flex-none sm:px-10' })}
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          {pricing.inStock ? 'Додати в кошик' : 'Немає в наявності'}
        </button>
      </div>

      {inCart > 0 && (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          У кошику: <span className="font-semibold text-foreground">{inCart} шт.</span>
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          aria-pressed={favorite}
          onClick={() => toggleFavorite(product.slug)}
          className={buttonVariants({ variant: 'outline', className: 'gap-2' })}
        >
          <Heart className={cn('size-4', favorite && 'fill-accent text-accent')} aria-hidden="true" />
          {favorite ? 'В обраному' : 'До обраного'}
        </button>
        <button
          type="button"
          aria-pressed={compared}
          onClick={() => toggleCompare(product.slug)}
          className={buttonVariants({ variant: 'outline', className: 'gap-2' })}
        >
          <Scale className="size-4" aria-hidden="true" />
          {compared ? 'У порівнянні' : 'Порівняти'}
        </button>
      </div>
    </div>
  )
}
