import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/store/breadcrumbs'
import { SectionHeading } from '@/components/store/section-heading'
import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Особистий кабінет',
  robots: { index: false, follow: false },
}

export default function AccountPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Кабінет' }]} />
      <SectionHeading title="Особистий кабінет" description="Історія замовлень, рецепти та збережені адреси." />
      <div className="flex flex-col items-start gap-5 rounded-lg border bg-surface p-8">
        <p className="leading-relaxed text-muted-foreground">
          Вхід до кабінету ще не підключено. Поки що можна оформити замовлення без реєстрації, а з питаннями звернутися
          до фармацевта.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/checkout" className={buttonVariants()}>
            Оформити замовлення
          </Link>
          <Link href="/contacts" className={buttonVariants({ variant: 'outline' })}>
            Зв’язатися з аптекою
          </Link>
        </div>
      </div>
    </div>
  )
}
