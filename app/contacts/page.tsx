import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { InfoPage } from '@/components/store/info-page'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Контакти',
  description: 'Телефон, email і адреса онлайн-аптеки Pharms. Фармацевт відповідає щодня.',
}

export default function ContactsPage() {
  const contacts = [
    { icon: Phone, label: 'Телефон', value: siteConfig.phone, href: siteConfig.phoneHref },
    { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: 'Адреса', value: siteConfig.address },
    { icon: Clock, label: 'Графік роботи', value: siteConfig.workHours },
  ]

  return (
    <InfoPage title="Контакти" lead="Маєте питання щодо ліків, замовлення чи доставки? Зв’яжіться з нами зручним способом.">
      <ul className="grid gap-4 sm:grid-cols-2">
        {contacts.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex gap-4 rounded-lg border bg-surface p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-md bg-muted text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-sm text-muted-foreground">{label}</span>
              {href ? (
                <a href={href} className="font-semibold hover:text-primary hover:underline">
                  {value}
                </a>
              ) : (
                <span className="font-semibold">{value}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </InfoPage>
  )
}
