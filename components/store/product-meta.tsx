import { Star } from 'lucide-react'
import { discountPercent, formatPrice, pluralize } from '@/lib/format'
import type { ProductBadge } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductPrice({
  price,
  oldPrice,
  className,
}: {
  price: number
  oldPrice?: number
  className?: string
}) {
  const hasDiscount = oldPrice !== undefined && oldPrice > price
  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-1', className)}>
      <span className="text-lg font-semibold tabular-nums">{formatPrice(price)}</span>
      {hasDiscount && (
        <>
          <span className="text-sm tabular-nums text-muted-foreground line-through">
            <span className="sr-only">Стара ціна </span>
            {formatPrice(oldPrice)}
          </span>
          <span className="rounded-sm bg-accent px-1.5 py-0.5 text-xs font-semibold text-accent-foreground">
            −{discountPercent(price, oldPrice)}%
          </span>
        </>
      )}
    </div>
  )
}

export function ProductRating({
  rating,
  reviewsCount,
  className,
}: {
  rating: number
  reviewsCount: number
  className?: string
}) {
  const filledStars = Math.round(rating)
  return (
    <div className={cn('flex items-center gap-1.5 text-sm', className)}>
      <span className="flex items-center text-accent" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={cn('size-3.5', index < filledStars ? 'fill-current' : 'text-border')}
          />
        ))}
      </span>
      <span className="sr-only">Рейтинг {rating.toLocaleString('uk-UA')} з 5</span>
      <span className="font-medium tabular-nums">{rating.toLocaleString('uk-UA', { minimumFractionDigits: 1 })}</span>
      <span className="text-muted-foreground">
        ({reviewsCount} {pluralize(reviewsCount, ['відгук', 'відгуки', 'відгуків'])})
      </span>
    </div>
  )
}

const badgeLabels: Record<ProductBadge, string> = {
  sale: 'Акція',
  new: 'Новинка',
  hit: 'Хіт',
}

const badgeStyles: Record<ProductBadge, string> = {
  sale: 'bg-accent text-accent-foreground',
  new: 'bg-primary text-primary-foreground',
  hit: 'bg-secondary text-secondary-foreground',
}

export function ProductBadges({
  badges,
  prescription,
  className,
}: {
  badges: ProductBadge[]
  prescription: boolean
  className?: string
}) {
  if (badges.length === 0 && !prescription) return null
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {badges.map((badge) => (
        <li key={badge} className={cn('rounded-sm px-2 py-1 text-xs font-semibold', badgeStyles[badge])}>
          {badgeLabels[badge]}
        </li>
      ))}
      {prescription && (
        <li className="rounded-sm bg-foreground px-2 py-1 text-xs font-semibold text-background">За рецептом</li>
      )}
    </ul>
  )
}
