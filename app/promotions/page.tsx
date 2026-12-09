import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { SectionHeading } from '@/components/store/section-heading'
import { getPromotions } from '@/lib/data/queries'
import { formatDate } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Акції',
  description: 'Актуальні акції та знижки онлайн-аптеки Pharms.',
}

export default function PromotionsPage() {
  const promotions = getPromotions()

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Акції' }]} />
      <SectionHeading title="Акції" description="Знижки і спеціальні пропозиції. Умови діють до вказаної дати." />
      <ul className="grid gap-5 md:grid-cols-2">
        {promotions.map((promotion) => (
          <li key={promotion.slug}>
            <Link
              href={`/catalog/${promotion.categorySlug}`}
              className="group flex h-full flex-col overflow-hidden rounded-lg border bg-surface transition-shadow hover:shadow-md sm:flex-row"
            >
              <span className="relative aspect-[16/10] bg-muted sm:aspect-auto sm:w-56 sm:shrink-0">
                <Image src={promotion.image} alt="" fill sizes="(min-width: 640px) 224px, 100vw" className="object-cover" />
              </span>
              <span className="flex flex-1 flex-col gap-2.5 p-5">
                <span className="w-fit rounded-sm bg-accent px-2 py-1 text-xs font-semibold text-accent-foreground">
                  {promotion.label}
                </span>
                <span className="text-lg font-semibold leading-snug group-hover:text-primary">{promotion.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{promotion.description}</span>
                <span className="mt-auto pt-2 font-mono text-xs text-muted-foreground">Діє до {formatDate(promotion.endsAt)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
