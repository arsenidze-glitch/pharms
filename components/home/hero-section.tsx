import Image from 'next/image'
import Link from 'next/link'
import { Stethoscope, Truck, ShieldCheck, type LucideIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { siteConfig } from '@/lib/site'

const trustPoints: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Stethoscope, title: 'Фармацевт на зв’язку', text: `Консультації щодня, ${siteConfig.workHours.replace('щодня ', '')}` },
  { icon: Truck, title: 'Доставка по Україні', text: `Безкоштовно від ${siteConfig.freeDeliveryFrom} ₴` },
  { icon: ShieldCheck, title: 'Оригінальна продукція', text: 'Ліцензовані постачальники' },
]

export function HeroSection() {
  return (
    <section className="border-b bg-muted/50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">Онлайн-аптека · доставка по Україні</p>
          <h1 className="text-balance text-4xl font-semibold leading-[1.1] sm:text-5xl">
            Ліки, вітаміни та медтехніка з доставкою до дверей
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{siteConfig.description}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/catalog" className={buttonVariants({ size: 'lg' })}>
              Перейти до каталогу
            </Link>
            <Link href="/promotions" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              Акції тижня
            </Link>
          </div>
          <ul className="grid gap-4 border-t pt-6 sm:grid-cols-3">
            {trustPoints.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-md bg-surface text-primary shadow-sm">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold">{title}</span>
                  <span className="text-sm text-muted-foreground">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface shadow-sm">
          <Image
            src="/images/hero.png"
            alt="Аптечні товари: ліки, вітаміни та засоби догляду"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
