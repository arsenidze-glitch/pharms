import { Star } from 'lucide-react'
import { ProductRating } from '@/components/store/product-meta'
import { formatDate } from '@/lib/format'
import type { Product, Review } from '@/lib/types'

export function ProductReviews({ product, reviews }: { product: Product; reviews: Review[] }) {
  const totalRatings = product.ratingDistribution.reduce((sum, count) => sum + count, 0) || 1

  return (
    <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
      <div className="flex flex-col gap-4">
        <p className="text-4xl font-semibold tabular-nums">
          {product.rating.toLocaleString('uk-UA', { minimumFractionDigits: 1 })}
        </p>
        <ProductRating rating={product.rating} reviewsCount={product.reviewsCount} />
        <ul className="flex flex-col gap-2.5">
          {product.ratingDistribution.map((count, index) => {
            const stars = 5 - index
            const percent = Math.round((count / totalRatings) * 100)
            return (
              <li key={stars} className="flex items-center gap-3 text-sm">
                <span className="flex w-10 shrink-0 items-center gap-1 tabular-nums">
                  {stars}
                  <Star className="size-3.5 fill-current text-accent" aria-hidden="true" />
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <span className="block h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
                </span>
                <span className="w-8 text-right tabular-nums text-muted-foreground">{count}</span>
              </li>
            )
          })}
        </ul>
      </div>

      {reviews.length > 0 ? (
        <ul className="flex flex-col divide-y">
          {reviews.map((review) => (
            <li key={review.id} className="flex flex-col gap-2 py-6 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{review.author}</p>
                <p className="text-xs text-muted-foreground">{formatDate(review.publishedAt)}</p>
              </div>
              <p className="flex items-center gap-1 text-sm text-accent">
                <span className="sr-only">Оцінка {review.rating} з 5</span>
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className={index < review.rating ? 'size-3.5 fill-current' : 'size-3.5 text-border'}
                  />
                ))}
              </p>
              <p className="leading-relaxed text-muted-foreground">{review.text}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">Відгуків про цей товар ще немає.</p>
      )}
    </div>
  )
}
