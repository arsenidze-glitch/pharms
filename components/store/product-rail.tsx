import { ProductCard } from '@/components/store/product-card'
import type { Product } from '@/lib/types'

export function ProductRail({ products }: { products: Product[] }) {
  return (
    <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible">
      {products.map((product) => (
        <li key={product.slug} className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-auto">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
