import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { CheckoutForm } from '@/components/checkout/checkout-form'
import { SectionHeading } from '@/components/store/section-heading'

export const metadata: Metadata = {
  title: 'Оформлення замовлення',
  robots: { index: false, follow: false },
}

export default function CheckoutPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Оформлення' }]} />
      <SectionHeading title="Оформлення замовлення" description="Заповніть контакти, оберіть доставку та оплату." />
      <CheckoutForm />
    </div>
  )
}
