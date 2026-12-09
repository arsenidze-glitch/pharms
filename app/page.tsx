import type { Metadata } from 'next'
import { ArticlesSection } from '@/components/home/articles-section'
import { HeroSection } from '@/components/home/hero-section'
import { PromoSection } from '@/components/home/promo-section'
import { CategoryGrid } from '@/components/store/category-grid'
import { ProductRail } from '@/components/store/product-rail'
import { SectionHeading } from '@/components/store/section-heading'
import { getNewProducts, getPopularProducts } from '@/lib/data/queries'

export const metadata: Metadata = {
  title: 'Онлайн-аптека з доставкою по Україні',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const popularProducts = getPopularProducts(4)
  const newProducts = getNewProducts(4)

  return (
    <>
      <HeroSection />
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-12 lg:py-16">
        <PromoSection />

        <section aria-label="Категорії" className="flex flex-col gap-6">
          <SectionHeading eyebrow="Каталог" title="Категорії товарів" description="Ліки, БАДи, медтехніка та засоби догляду в одному місці." />
          <CategoryGrid />
        </section>

        <section aria-label="Популярні товари" className="flex flex-col gap-6">
          <SectionHeading eyebrow="Хіти продажу" title="Популярне цього тижня" />
          <ProductRail products={popularProducts} />
        </section>

        <section aria-label="Новинки" className="flex flex-col gap-6">
          <SectionHeading eyebrow="Новинки" title="Нове в асортименті" />
          <ProductRail products={newProducts} />
        </section>

        <ArticlesSection />
      </div>
    </>
  )
}
