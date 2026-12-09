import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { CompareTable } from '@/components/store/compare-table'
import { SectionHeading } from '@/components/store/section-heading'

export const metadata: Metadata = {
  title: 'Порівняння товарів',
  robots: { index: false, follow: false },
}

export default function ComparePage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Порівняння' }]} />
      <SectionHeading title="Порівняння товарів" description="Порівнюйте до чотирьох товарів одночасно." />
      <CompareTable />
    </div>
  )
}
