import Link from 'next/link'
import { Logo } from '@/components/store/logo'
import { getCategories } from '@/lib/data/queries'
import { siteConfig } from '@/lib/site'

const buyerLinks = [
  { href: '/delivery', label: 'Доставка і оплата' },
  { href: '/warranty', label: 'Гарантія і повернення' },
  { href: '/faq', label: 'Питання і відповіді' },
  { href: '/contacts', label: 'Контакти' },
]

const companyLinks = [
  { href: '/about', label: 'Про компанію' },
  { href: '/brands', label: 'Бренди' },
  { href: '/promotions', label: 'Акції' },
  { href: '/blog', label: 'Блог' },
]

const legalLinks = [
  { href: '/offer', label: 'Публічна оферта' },
  { href: '/privacy', label: 'Політика конфіденційності' },
]

export function SiteFooter() {
  const categories = getCategories()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t bg-surface pb-20 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{siteConfig.description}</p>
          <ul className="flex flex-col gap-1.5 text-sm">
            <li>
              <a href={siteConfig.phoneHref} className="font-semibold hover:text-primary">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="text-muted-foreground hover:text-foreground">
                {siteConfig.email}
              </a>
            </li>
            <li className="text-muted-foreground">{siteConfig.workHours}</li>
          </ul>
        </div>

        <FooterColumn title="Каталог" links={categories.map((category) => ({ href: `/catalog/${category.slug}`, label: category.name }))} />
        <FooterColumn title="Покупцям" links={buyerLinks} />
        <FooterColumn title="Компанія" links={companyLinks} />
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-muted-foreground">
          <p className="max-w-4xl leading-relaxed">
            Інформація на сайті має довідковий характер і не є медичною порадою. Перед застосуванням лікарських засобів
            та БАДів проконсультуйтеся з лікарем або фармацевтом. Рецептурні препарати відпускаються лише за рецептом.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {siteConfig.name}. Усі права захищено.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-3">
      <h2 className="font-mono text-xs uppercase tracking-wide text-muted-foreground">{title}</h2>
      <ul className="flex flex-col gap-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-primary">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
