import type { Metadata } from 'next'
import { InfoPage, InfoSection } from '@/components/store/info-page'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Гарантія і повернення',
  description: 'Гарантія на медтехніку та умови повернення товарів в онлайн-аптеці Pharms.',
}

export default function WarrantyPage() {
  return (
    <InfoPage title="Гарантія і повернення" lead="Що робити, якщо товар не підійшов або має недолік.">
      <InfoSection title="Гарантія на медтехніку">
        <p>
          На тонометри, пульсоксиметри, термометри та інші вироби медтехніки діє гарантія виробника. Гарантійний термін
          вказано в картці товару та в документах до виробу.
        </p>
      </InfoSection>
      <InfoSection title="Повернення товару">
        <p>
          Товар належної якості, який не був у використанні та має збережену упаковку, можна повернути протягом 14 днів
          з моменту отримання. Ліки, що відпускаються без рецепта, поверненню не підлягають, якщо порушена цілісність
          упаковки.
        </p>
        <p>
          Щоб оформити повернення, напишіть на {siteConfig.email} або зателефонуйте за номером {siteConfig.phone}.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
