import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getCategoryIcon } from '@/lib/category-icons'
import { getCategories, getProductsByCategory } from '@/lib/data/queries'
import { pluralize } from '@/lib/format'

export function CategoryGrid() {
  const categories = getCategories()

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => {
        const Icon = getCategoryIcon(category.slug)
        const count = getProductsByCategory(category.slug).length
        return (
          <li key={category.slug}>
            <Link
              href={`/catalog/${category.slug}`}
              className="group flex h-full items-stretch overflow-hidden rounded-lg border bg-surface transition-shadow hover:shadow-md"
            >
              <span className="relative w-28 shrink-0 bg-muted sm:w-32">
                <Image src={category.image} alt="" fill sizes="128px" className="object-cover" />
              </span>
              <span className="flex flex-1 flex-col gap-1.5 p-4">
                <span className="flex items-center gap-2 text-base font-semibold group-hover:text-primary">
                  <Icon className="size-4 text-primary" aria-hidden="true" />
                  {category.name}
                </span>
                <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{category.description}</span>
                <span className="mt-auto flex items-center justify-between pt-2 text-xs text-muted-foreground">
                  <span className="tabular-nums">
                    {count} {pluralize(count, ['товар', 'товари', 'товарів'])}
                  </span>
                  <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
