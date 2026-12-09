import type { Metadata } from 'next'
import { InfoPage, InfoSection } from '@/components/store/info-page'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Про аптеку',
  description: 'Pharms — онлайн-аптека з доставкою по Україні. Ліцензований асортимент і консультації фармацевтів.',
}

export default function AboutPage() {
  return (
    <InfoPage title="Про аптеку" lead={siteConfig.description}>
      <InfoSection title="Що ми робимо">
        <p>
          Pharms працює з ліцензованими постачальниками та пропонує ліки без рецепта, вітаміни, засоби догляду, дитячі
          товари та медичну техніку для домашнього використання.
        </p>
      </InfoSection>
      <InfoSection title="Наш підхід">
        <p>
          Кожен товар у каталозі має повний опис, склад або характеристики та інформацію про рецептурний статус. Якщо
          потрібна консультація, фармацевт відповідає через телефон або email. Ми не замінюємо лікаря: перед прийомом
          препаратів уважно читайте інструкцію та консультуйтеся з фахівцем.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
