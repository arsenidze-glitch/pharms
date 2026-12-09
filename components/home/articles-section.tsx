import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/store/section-heading'
import { getArticles } from '@/lib/data/queries'
import { formatDate } from '@/lib/format'

export function ArticlesSection() {
  const articles = getArticles().slice(0, 3)

  return (
    <section aria-label="Статті" className="flex flex-col gap-6">
      <SectionHeading
        eyebrow="Блог"
        title="Поради фармацевтів"
        action={
          <Link href="/blog" className="text-sm font-semibold text-primary hover:underline">
            Усі статті
          </Link>
        }
      />
      <ul className="grid gap-5 md:grid-cols-3">
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard slug={article.slug} title={article.title} excerpt={article.excerpt} image={article.image} tag={article.tag} publishedAt={article.publishedAt} readMinutes={article.readMinutes} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ArticleCard({
  slug,
  title,
  excerpt,
  image,
  tag,
  publishedAt,
  readMinutes,
}: {
  slug: string
  title: string
  excerpt: string
  image: string
  tag: string
  publishedAt: string
  readMinutes: number
}) {
  return (
    <Link href={`/blog/${slug}`} className="group flex h-full flex-col overflow-hidden rounded-lg border bg-surface transition-shadow hover:shadow-md">
      <span className="relative aspect-[16/10] bg-muted">
        <Image src={image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      </span>
      <span className="flex flex-1 flex-col gap-2.5 p-5">
        <span className="font-mono text-xs uppercase tracking-wide text-primary">{tag}</span>
        <span className="text-lg font-semibold leading-snug group-hover:text-primary">{title}</span>
        <span className="text-sm leading-relaxed text-muted-foreground">{excerpt}</span>
        <span className="mt-auto pt-2 text-xs text-muted-foreground">
          {formatDate(publishedAt)} · {readMinutes} хв читання
        </span>
      </span>
    </Link>
  )
}
