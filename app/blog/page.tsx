import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { SectionHeading } from '@/components/store/section-heading'
import { ArticleCard } from '@/components/home/articles-section'
import { getArticles } from '@/lib/data/queries'

export const metadata: Metadata = {
  title: 'Блог',
  description: 'Поради фармацевтів про ліки, вітаміни, догляд за шкірою та здоровʼя дітей.',
}

export default function BlogPage() {
  const articles = getArticles()

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Блог' }]} />
      <SectionHeading title="Блог" description="Корисні матеріали від фармацевтів нашої аптеки." />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard
              slug={article.slug}
              title={article.title}
              excerpt={article.excerpt}
              image={article.image}
              tag={article.tag}
              publishedAt={article.publishedAt}
              readMinutes={article.readMinutes}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
