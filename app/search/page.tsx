import type { Metadata } from 'next'
import { Search } from 'lucide-react'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { ProductGrid } from '@/components/store/product-grid'
import { getPopularProducts, searchProducts } from '@/lib/data/queries'
import { pluralize } from '@/lib/format'

type SearchPageProps = { searchParams: Promise<{ q?: string }> }

export const metadata: Metadata = {
  title: 'Пошук',
  robots: { index: false, follow: true },
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = '' } = await searchParams
  const query = q.trim()
  const results = query ? searchProducts(query, 48) : []

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Пошук' }]} />

      <header className="flex flex-col gap-5">
        <h1 className="text-3xl font-semibold sm:text-4xl">{query ? `Пошук: «${query}»` : 'Пошук товарів'}</h1>
        <form role="search" action="/search" className="flex max-w-xl gap-2">
          <label htmlFor="search-page-input" className="sr-only">
            Назва товару, бренд або артикул
          </label>
          <input
            id="search-page-input"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Назва товару, бренд або артикул"
            className="h-11 min-w-0 flex-1 rounded-md border bg-surface px-3.5 text-sm placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
          />
          <button
            type="submit"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Search className="size-4" aria-hidden="true" />
            Знайти
          </button>
        </form>
      </header>

      {query ? (
        results.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Знайдено {results.length} {pluralize(results.length, ['товар', 'товари', 'товарів'])}
            </p>
            <ProductGrid products={results} />
          </>
        ) : (
          <div className="flex flex-col gap-6 rounded-lg border bg-surface p-8">
            <p className="text-muted-foreground">
              За запитом «{query}» нічого не знайдено. Спробуйте інше слово або перегляньте популярні товари.
            </p>
            <ProductGrid products={getPopularProducts(4)} />
          </div>
        )
      ) : (
        <p className="text-muted-foreground">Введіть назву ліків, бренд або артикул, щоб знайти товар.</p>
      )}
    </div>
  )
}
