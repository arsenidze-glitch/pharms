import { ProductCard } from '@/components/store/product-card'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <ul className={cn('grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4', className)}>
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
