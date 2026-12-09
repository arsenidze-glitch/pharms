'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, ChevronRight, Menu } from 'lucide-react'
import { useId, useState } from 'react'
import { getCategoryIcon } from '@/lib/category-icons'
import { getCategories, getProductsByCategory } from '@/lib/data/queries'
import { pluralize } from '@/lib/format'
import { cn } from '@/lib/utils'

export function CategoryMegaMenu() {
  const categories = getCategories()
  const panelId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const [activeSlug, setActiveSlug] = useState(categories[0].slug)
  const activeCategory = categories.find((category) => category.slug === activeSlug) ?? categories[0]
  const productCount = getProductsByCategory(activeCategory.slug).length

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          'inline-flex h-10 items-center gap-2 rounded-md px-3.5 text-sm font-semibold transition-colors',
          isOpen ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        )}
      >
        <Menu className="size-4" aria-hidden="true" />
        Каталог
        <ChevronDown className={cn('size-4 transition-transform', isOpen && 'rotate-180')} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          id={panelId}
          className="absolute left-0 top-full z-50 mt-2 grid w-[min(960px,90vw)] grid-cols-[260px_1fr] overflow-hidden rounded-lg border bg-surface shadow-xl"
        >
          <ul className="max-h-[70vh] overflow-y-auto border-r bg-background p-2">
            {categories.map((category) => {
              const Icon = getCategoryIcon(category.slug)
              const isActive = category.slug === activeCategory.slug
              return (
                <li key={category.slug}>
                  <Link
                    href={`/catalog/${category.slug}`}
                    onMouseEnter={() => setActiveSlug(category.slug)}
                    onFocus={() => setActiveSlug(category.slug)}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors',
                      isActive ? 'bg-surface font-semibold text-primary shadow-sm' : 'hover:bg-surface',
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span className="flex-1">{category.name}</span>
                    <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="relative flex flex-col gap-6 p-6">
            <div className="flex items-start gap-5">
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-semibold">{activeCategory.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{activeCategory.description}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {productCount} {pluralize(productCount, ['товар', 'товари', 'товарів'])}
                </p>
              </div>
              <div className="relative hidden size-24 shrink-0 overflow-hidden rounded-md bg-muted xl:block">
                <Image src={activeCategory.image} alt="" fill sizes="96px" className="object-cover" />
              </div>
            </div>

            <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
              {activeCategory.subcategories.map((subcategory) => (
                <li key={subcategory.slug}>
                  <Link
                    href={`/catalog/${activeCategory.slug}?sub=${subcategory.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-muted hover:text-primary"
                  >
                    {subcategory.name}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href={`/catalog/${activeCategory.slug}`}
              onClick={() => setIsOpen(false)}
              className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Усі товари категорії
              <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
