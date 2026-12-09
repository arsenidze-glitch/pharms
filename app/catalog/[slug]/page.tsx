import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { ProductGrid } from '@/components/store/product-grid'
import { getCategories, getCategoryBySlug, getProductsByCategory } from '@/lib/data/queries'
import { pluralize } from '@/lib/format'
import { cn } from '@/lib/utils'

type CategoryPageProps = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ sub?: string }>
}

export function generateStaticParams() {
  return getCategories().map((category) => ({ slug: category.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) return { title: 'Категорію не знайдено' }
  return { title: category.name, description: category.description }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params
  const { sub } = await searchParams
  const category = getCategoryBySlug(slug)
  if (!category) notFound()

  const activeSubcategory = category.subcategories.find((item) => item.slug === sub)
  const products = getProductsByCategory(category.slug, activeSubcategory?.slug)

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs
        items={[{ label: 'Каталог', href: '/catalog' }, { label: category.name }]}
      />

      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold sm:text-4xl">{activeSubcategory?.name ?? category.name}</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">{category.description}</p>
      </header>

      <nav aria-label="Підкатегорії" className="no-scrollbar -mx-4 overflow-x-auto px-4">
        <ul className="flex w-max gap-2">
          <li>
            <SubcategoryLink href={`/catalog/${category.slug}`} active={!activeSubcategory}>
              Усі товари
            </SubcategoryLink>
          </li>
          {category.subcategories.map((subcategory) => {
            const count = getProductsByCategory(category.slug, subcategory.slug).length
            return (
              <li key={subcategory.slug}>
                <SubcategoryLink
                  href={`/catalog/${category.slug}?sub=${subcategory.slug}`}
                  active={activeSubcategory?.slug === subcategory.slug}
                >
                  {subcategory.name}
                  <span className="ml-1.5 tabular-nums opacity-70">{count}</span>
                </SubcategoryLink>
              </li>
            )
          })}
        </ul>
      </nav>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {products.length} {pluralize(products.length, ['товар', 'товари', 'товарів'])}
      </p>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p className="rounded-lg border bg-surface p-8 text-center text-muted-foreground">
          У цій підкатегорії поки немає товарів.
        </p>
      )}
    </div>
  )
}

function SubcategoryLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'inline-flex h-9 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors',
        active ? 'border-primary bg-primary text-primary-foreground' : 'bg-surface hover:border-primary hover:text-primary',
      )}
    >
      {children}
    </Link>
  )
}
