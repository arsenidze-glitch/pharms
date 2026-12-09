import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/store/section-heading'
import { getPromotions } from '@/lib/data/queries'
import { formatDate } from '@/lib/format'

export function PromoSection() {
  const promotions = getPromotions()

  return (
    <section aria-label="Акції" className="flex flex-col gap-6">
      <SectionHeading eyebrow="Вигода" title="Актуальні акції" />
      <ul className="grid gap-5 md:grid-cols-3">
        {promotions.map((promotion) => (
          <li key={promotion.slug}>
            <Link
              href={`/catalog/${promotion.categorySlug}`}
              className="group flex h-full flex-col overflow-hidden rounded-lg border bg-surface transition-shadow hover:shadow-md"
            >
              <span className="relative aspect-[16/10] bg-muted">
                <Image
                  src={promotion.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="flex flex-1 flex-col gap-2.5 p-5">
                <span className="w-fit rounded-sm bg-accent px-2 py-1 text-xs font-semibold text-accent-foreground">
                  {promotion.label}
                </span>
                <span className="text-lg font-semibold leading-snug group-hover:text-primary">{promotion.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{promotion.description}</span>
                <span className="mt-auto pt-2 font-mono text-xs text-muted-foreground">
                  Діє до {formatDate(promotion.endsAt)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
