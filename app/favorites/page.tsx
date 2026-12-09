import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { FavoritesView } from '@/components/store/favorites-view'
import { SectionHeading } from '@/components/store/section-heading'

export const metadata: Metadata = {
  title: 'Обране',
  robots: { index: false, follow: false },
}

export default function FavoritesPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Обране' }]} />
      <SectionHeading title="Обране" description="Товари, які ви зберегли. Збережені дані зберігаються у цьому браузері." />
      <FavoritesView />
    </div>
  )
}
