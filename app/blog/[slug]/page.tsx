import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { getArticleBySlug, getArticles } from '@/lib/data/queries'
import { formatDate } from '@/lib/format'

type ArticlePageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return { title: 'Статтю не знайдено' }
  return { title: article.title, description: article.excerpt, openGraph: { images: [article.image] } }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Блог', href: '/blog' }, { label: article.title }]} />

      <header className="flex flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-wide text-primary">{article.tag}</p>
        <h1 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">{article.title}</h1>
        <p className="text-sm text-muted-foreground">
          {formatDate(article.publishedAt)} · {article.readMinutes} хв читання
        </p>
      </header>

      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-muted">
        <Image src={article.image} alt="" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
      </div>

      <div className="flex flex-col gap-5 text-lg leading-relaxed">
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
