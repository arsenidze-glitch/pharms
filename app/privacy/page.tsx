import type { Metadata } from 'next'
import { InfoPage, InfoSection } from '@/components/store/info-page'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Політика конфіденційності',
  description: 'Як онлайн-аптека Pharms збирає, використовує та захищає персональні дані клієнтів.',
}

export default function PrivacyPage() {
  return (
    <InfoPage title="Політика конфіденційності" lead="Ми збираємо лише ті дані, які потрібні для обробки замовлення.">
      <InfoSection title="Які дані ми збираємо">
        <p>Імʼя, телефон, email, адреса доставки та дані про замовлення, які ви вводите під час оформлення.</p>
      </InfoSection>
      <InfoSection title="Для чого ми їх використовуємо">
        <p>
          Для обробки та доставки замовлень, зворотного зв’язку та відповідей на запити. Дані не передаються третім
          особам, крім служб доставки та платіжних сервісів, потрібних для виконання замовлення.
        </p>
      </InfoSection>
      <InfoSection title="Ваші права">
        <p>
          Ви можете запросити доступ до своїх даних, їх виправлення або видалення, написавши на {siteConfig.email}.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
