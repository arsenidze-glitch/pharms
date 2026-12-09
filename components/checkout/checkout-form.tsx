'use client'

import Link from 'next/link'
import { CheckCircle2, ShieldCheck } from 'lucide-react'
import { useId, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from 'react'
import { useStore } from '@/components/store/store-provider'
import { buttonVariants } from '@/components/ui/button'
import { resolveCartLines } from '@/lib/data/queries'
import { formatPrice } from '@/lib/format'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

type DeliveryId = 'courier' | 'post' | 'pickup'
type PaymentId = 'card' | 'cod'

const deliveryOptions: { id: DeliveryId; title: string; note: string; price: number }[] = [
  { id: 'courier', title: 'Кур’єр до дверей', note: '1–2 робочі дні', price: 80 },
  { id: 'post', title: 'Відділення Нової пошти', note: '1–3 робочі дні', price: 60 },
  { id: 'pickup', title: 'Самовивіз з аптеки', note: 'Після підтвердження замовлення', price: 0 },
]

const paymentOptions: { id: PaymentId; title: string }[] = [
  { id: 'card', title: 'Карткою онлайн' },
  { id: 'cod', title: 'Післяплата при отриманні' },
]

export function CheckoutForm() {
  const { cart, cartCount, openCart } = useStore()
  const [deliveryId, setDeliveryId] = useState<DeliveryId>('courier')
  const [paymentId, setPaymentId] = useState<PaymentId>('card')
  const [orderNumber, setOrderNumber] = useState<string | null>(null)

  const lines = resolveCartLines(cart)
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)
  const hasOutOfStock = lines.some((line) => !line.inStock)
  const hasPrescription = lines.some((line) => line.product.prescription)
  const delivery = deliveryOptions.find((option) => option.id === deliveryId) ?? deliveryOptions[0]
  const deliveryPrice = delivery.id === 'pickup' || subtotal >= siteConfig.freeDeliveryFrom ? 0 : delivery.price
  const total = subtotal + deliveryPrice

  if (orderNumber) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-lg border bg-surface p-8">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h2 className="text-2xl font-semibold">Дякуємо за замовлення</h2>
        <p className="leading-relaxed text-muted-foreground">
          Номер вашого замовлення: <span className="font-mono font-semibold text-foreground">{orderNumber}</span>.
          Фармацевт зв’яжеться з вами для підтвердження.
        </p>
        <Link href="/catalog" className={buttonVariants({ variant: 'outline' })}>
          Повернутися до каталогу
        </Link>
      </div>
    )
  }

  if (cartCount === 0) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-lg border bg-surface p-8">
        <p className="text-muted-foreground">Ваш кошик порожній. Додайте товари з каталогу, щоб оформити замовлення.</p>
        <Link href="/catalog" className={buttonVariants()}>
          Перейти до каталогу
        </Link>
      </div>
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (hasOutOfStock) return
    setOrderNumber(`PH-${Math.floor(100000 + Math.random() * 900000)}`)
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
      <form onSubmit={handleSubmit} className="flex flex-col gap-10">
        <FormSection title="Контакти">
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField name="name" label="Імʼя та прізвище" autoComplete="name" required />
            <TextField
              name="phone"
              label="Телефон"
              type="tel"
              autoComplete="tel"
              placeholder="+380 00 000 00 00"
              pattern="[0-9 +()\-]{10,19}"
              required
            />
            <TextField name="email" label="Email (необовʼязково)" type="email" autoComplete="email" />
          </div>
        </FormSection>

        <FormSection title="Доставка">
          <div className="grid gap-3 sm:grid-cols-3">
            {deliveryOptions.map((option) => (
              <ChoiceCard
                key={option.id}
                name="delivery"
                value={option.id}
                title={option.title}
                note={option.note}
                checked={deliveryId === option.id}
                onSelect={() => setDeliveryId(option.id)}
              />
            ))}
          </div>
          {delivery.id !== 'pickup' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField name="city" label="Місто" autoComplete="address-level2" required />
              <TextField name="address" label="Відділення або адреса" autoComplete="street-address" required />
            </div>
          )}
        </FormSection>

        <FormSection title="Оплата">
          <div className="grid gap-3 sm:grid-cols-2">
            {paymentOptions.map((option) => (
              <ChoiceCard
                key={option.id}
                name="payment"
                value={option.id}
                title={option.title}
                checked={paymentId === option.id}
                onSelect={() => setPaymentId(option.id)}
              />
            ))}
          </div>
        </FormSection>

        {hasPrescription && (
          <p className="rounded-md border border-accent/40 bg-accent/10 p-4 text-sm leading-relaxed">
            У кошику є препарати за рецептом. Перед відправленням фармацевт перевірить рецепт або попросить завантажити
            його в особистому кабінеті.
          </p>
        )}

        {hasOutOfStock && (
          <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 p-4 text-sm">
            Частини товарів немає в наявності. Приберіть їх з кошика, щоб оформити замовлення.{' '}
            <button type="button" onClick={openCart} className="font-semibold underline underline-offset-4">
              Відкрити кошик
            </button>
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
            Дані передаються у захищеному з’єднанні
          </p>
          <button type="submit" disabled={hasOutOfStock} className={buttonVariants({ size: 'lg', className: 'h-12 px-10' })}>
            Підтвердити замовлення
          </button>
        </div>
      </form>

      <aside aria-label="Підсумок замовлення" className="h-fit rounded-lg border bg-surface p-6 lg:sticky lg:top-40">
        <h2 className="text-lg font-semibold">Ваше замовлення</h2>
        <ul className="mt-5 flex flex-col gap-4 border-b pb-5 text-sm">
          {lines.map((line) => (
            <li key={line.key} className="flex justify-between gap-4">
              <span className="min-w-0">
                <span className="line-clamp-2 block font-medium">{line.product.name}</span>
                <span className="text-muted-foreground">
                  {line.variant ? `${line.variant.label} · ` : ''}
                  {line.quantity} × {formatPrice(line.unitPrice)}
                </span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums">{formatPrice(line.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-5 flex flex-col gap-3 text-sm">
          <SummaryRow label="Товари" value={formatPrice(subtotal)} />
          <SummaryRow label="Доставка" value={deliveryPrice === 0 ? 'Безкоштовно' : formatPrice(deliveryPrice)} />
          <SummaryRow label="Разом" value={formatPrice(total)} strong />
        </dl>
      </aside>
    </div>
  )
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="mb-1 text-xl font-semibold">{title}</legend>
      {children}
    </fieldset>
  )
}

function TextField({ name, label, ...inputProps }: { name: string; label: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        className="h-11 rounded-md border bg-surface px-3.5 text-sm placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
        {...inputProps}
      />
    </div>
  )
}

function ChoiceCard({
  name,
  value,
  title,
  note,
  checked,
  onSelect,
}: {
  name: string
  value: string
  title: string
  note?: string
  checked: boolean
  onSelect: () => void
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer flex-col gap-1 rounded-md border bg-surface p-4 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
        checked && 'border-primary bg-primary/5',
      )}
    >
      <span className="flex items-center gap-3">
        <input type="radio" name={name} value={value} checked={checked} onChange={onSelect} className="size-4 accent-primary" />
        <span className="font-medium">{title}</span>
      </span>
      {note && <span className="pl-7 text-muted-foreground">{note}</span>}
    </label>
  )
}

function SummaryRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={cn('flex justify-between gap-4', strong && 'border-t pt-3 text-base font-semibold')}>
      <dt className={strong ? undefined : 'text-muted-foreground'}>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  )
}
