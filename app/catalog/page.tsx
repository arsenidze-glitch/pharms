import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { CategoryGrid } from '@/components/store/category-grid'

export const metadata: Metadata = {
  title: 'Каталог',
  description: 'Каталог онлайн-аптеки: ліки, вітаміни, медтехніка, догляд за шкірою, товари для мам і малюків.',
}

export default function CatalogPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Каталог' }]} />
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold sm:text-4xl">Каталог</h1>
        <p className="max-w-2xl text-muted-foreground leading-relaxed">
          Оберіть категорію, щоб переглянути товари в наявності та порівняти ціни.
        </p>
      </header>
      <CategoryGrid />
    </div>
  )
}
