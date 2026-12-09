'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Clock, Search } from 'lucide-react'
import { useId, useState, type FormEvent, type KeyboardEvent } from 'react'
import { useStore } from '@/components/store/store-provider'
import { getBrandBySlug, searchCategories, searchProducts } from '@/lib/data/queries'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'

export function SearchBox({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const router = useRouter()
  const inputId = useId()
  const { recentSearches, saveSearch } = useStore()
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const trimmedQuery = query.trim()
  const products = searchProducts(trimmedQuery, 5)
  const categories = searchCategories(trimmedQuery).slice(0, 3)
  const showDropdown = isOpen && (trimmedQuery.length > 0 || recentSearches.length > 0)

  function closeDropdown() {
    setIsOpen(false)
    onNavigate?.()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!trimmedQuery) return
    saveSearch(trimmedQuery)
    closeDropdown()
    router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') setIsOpen(false)
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('relative', className)}>
      <label htmlFor={inputId} className="sr-only">
        Пошук товарів
      </label>
      <div className="flex h-11 items-center gap-2.5 rounded-md border bg-surface px-3.5 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
        <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          id={inputId}
          type="search"
          value={query}
          autoComplete="off"
          placeholder="Ліки, вітаміни, бренди"
          onChange={(event) => {
            setQuery(event.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:appearance-none"
        />
      </div>

      {showDropdown && (
        <div
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-lg border bg-surface p-2 shadow-lg"
        >
          {trimmedQuery ? (
            <div className="flex flex-col">
              {products.length === 0 && categories.length === 0 && (
                <p className="px-3 py-4 text-sm text-muted-foreground">Нічого не знайдено за запитом «{trimmedQuery}»</p>
              )}
              {products.map((product) => (
                <Link
                  key={product.slug}
                  href={`/product/${product.slug}`}
                  onClick={closeDropdown}
                  className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-muted"
                >
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image src={product.image} alt="" fill sizes="44px" className="object-contain p-1" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-1 block text-sm font-medium">{product.name}</span>
                    <span className="block text-xs text-muted-foreground">{getBrandBySlug(product.brandSlug)?.name}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums">{formatPrice(product.price)}</span>
                </Link>
              ))}
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/catalog/${category.slug}`}
                  onClick={closeDropdown}
                  className="rounded-md px-3 py-2 text-sm hover:bg-muted"
                >
                  Категорія: <span className="font-medium">{category.name}</span>
                </Link>
              ))}
              {products.length > 0 && (
                <Link
                  href={`/search?q=${encodeURIComponent(trimmedQuery)}`}
                  onClick={closeDropdown}
                  className="mt-1 rounded-md border-t px-3 pt-3 pb-2 text-sm font-medium text-primary hover:underline"
                >
                  Усі результати для «{trimmedQuery}»
                </Link>
              )}
            </div>
          ) : (
            <div className="flex flex-col">
              <p className="px-3 pb-1 pt-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">Ви шукали</p>
              {recentSearches.map((item) => (
                <Link
                  key={item}
                  href={`/search?q=${encodeURIComponent(item)}`}
                  onClick={closeDropdown}
                  className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm hover:bg-muted"
                >
                  <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
                  {item}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </form>
  )
}
