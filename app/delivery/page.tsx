import type { Metadata } from 'next'
import { InfoPage, InfoSection } from '@/components/store/info-page'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Доставка і оплата',
  description: 'Способи доставки та оплати в онлайн-аптеці Pharms: кур’єр, Нова пошта, самовивіз.',
}

export default function DeliveryPage() {
  return (
    <InfoPage title="Доставка і оплата" lead="Доставляємо замовлення по всій Україні. Умови залежать від способу доставки.">
      <InfoSection title="Способи доставки">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Кур’єр до дверей — 1–2 робочі дні.</li>
          <li>Відділення Нової пошти — 1–3 робочі дні.</li>
          <li>Самовивіз з аптеки за адресою {siteConfig.address}.</li>
        </ul>
        <p>Безкоштовна доставка від {siteConfig.freeDeliveryFrom} ₴ для кур’єра і відділень Нової пошти.</p>
      </InfoSection>
      <InfoSection title="Способи оплати">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Оплата карткою онлайн під час оформлення.</li>
          <li>Післяплата при отриманні в відділенні або від кур’єра.</li>
          <li>Самовивіз — оплата в аптеці під час видачі.</li>
        </ul>
      </InfoSection>
      <InfoSection title="Рецептурні препарати">
        <p>
          Препарати за рецептом відпускаються лише за наявності рецепта. Рецепт можна завантажити в особистому кабінеті
          або пред’явити у відділенні самовивозу.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
