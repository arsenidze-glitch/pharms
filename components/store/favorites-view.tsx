'use client'

import Link from 'next/link'
import { useStore } from '@/components/store/store-provider'
import { ProductGrid } from '@/components/store/product-grid'
import { buttonVariants } from '@/components/ui/button'
import { getProductsBySlugs } from '@/lib/data/queries'

export function FavoritesView() {
  const { favorites } = useStore()
  const products = getProductsBySlugs(favorites)

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-lg border bg-surface p-8">
        <p className="text-muted-foreground">У вас ще немає збережених товарів. Натисніть на серце біля товару, щоб зберегти його тут.</p>
        <Link href="/catalog" className={buttonVariants()}>
          Перейти до каталогу
        </Link>
      </div>
    )
  }

  return <ProductGrid products={products} />
}
