import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { SectionHeading } from '@/components/store/section-heading'
import { getBrands, getProductsByBrand } from '@/lib/data/queries'
import { pluralize } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Бренди',
  description: 'Виробники та бренди, представлені в онлайн-аптеці Pharms.',
}

export default function BrandsPage() {
  const brands = getBrands()

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Бренди' }]} />
      <SectionHeading title="Бренди" description="Перевірені виробники з ліцензованими товарами." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => {
          const count = getProductsByBrand(brand.slug).length
          return (
            <li key={brand.slug}>
              <Link
                href={`/search?q=${encodeURIComponent(brand.name)}`}
                className="flex h-full flex-col gap-2 rounded-lg border bg-surface p-5 transition-shadow hover:shadow-md"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-lg font-semibold">{brand.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">{brand.country}</span>
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">{brand.description}</span>
                <span className="mt-auto pt-2 text-xs text-muted-foreground tabular-nums">
                  {count} {pluralize(count, ['товар', 'товари', 'товарів'])}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
