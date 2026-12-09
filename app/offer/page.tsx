import type { Metadata } from 'next'
import { InfoPage, InfoSection } from '@/components/store/info-page'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Публічна оферта',
  description: 'Умови продажу товарів в онлайн-аптеці Pharms.',
}

export default function OfferPage() {
  return (
    <InfoPage title="Публічна оферта" lead="Умови купівлі товарів в інтернет-магазині Pharms.">
      <InfoSection title="Загальні положення">
        <p>
          Цей документ є публічною пропозицією укласти договір купівлі-продажу товарів дистанційним способом. Оформлюючи
          замовлення, покупець погоджується з цими умовами.
        </p>
      </InfoSection>
      <InfoSection title="Оформлення і оплата">
        <p>
          Замовлення вважається прийнятим після підтвердження фармацевтом. Ціна товару вказана в гривнях з урахуванням
          податків. Вартість доставки визначається під час оформлення замовлення.
        </p>
      </InfoSection>
      <InfoSection title="Реквізити">
        <p>
          Продавець: {siteConfig.name}. Адреса: {siteConfig.address}. Email: {siteConfig.email}.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
