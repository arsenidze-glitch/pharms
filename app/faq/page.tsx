import type { Metadata } from 'next'
import { InfoPage } from '@/components/store/info-page'
import { faqItems } from '@/lib/data/content'

export const metadata: Metadata = {
  title: 'Питання і відповіді',
  description: 'Відповіді на поширені питання про замовлення, рецепти, доставку та оплату.',
}

export default function FaqPage() {
  return (
    <InfoPage title="Питання і відповіді" lead="Найчастіші запитання наших клієнтів.">
      <div className="flex flex-col divide-y rounded-lg border bg-surface">
        {faqItems.map((item) => (
          <details key={item.question} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">
              {item.question}
              <span aria-hidden="true" className="text-xl leading-none text-primary transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </InfoPage>
  )
}
