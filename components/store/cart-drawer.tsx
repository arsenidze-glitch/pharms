'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Trash2, X } from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import { QuantityStepper } from '@/components/store/quantity-stepper'
import { useStore } from '@/components/store/store-provider'
import { buttonVariants } from '@/components/ui/button'
import { resolveCartLines } from '@/lib/data/queries'
import { formatPrice } from '@/lib/format'
import { siteConfig } from '@/lib/site'

export function CartDrawer() {
  const { isCartOpen, closeCart, cart, setCartQuantity, removeFromCart } = useStore()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lines = useMemo(() => resolveCartLines(cart), [cart])
  const subtotal = lines.reduce((sum, line) => (line.inStock ? sum + line.lineTotal : sum), 0)
  const remainingForFreeDelivery = Math.max(0, siteConfig.freeDeliveryFrom - subtotal)

  useEffect(() => {
    if (!isCartOpen) return
    closeButtonRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isCartOpen, closeCart])

  if (!isCartOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Закрити кошик" onClick={closeCart} className="absolute inset-0 bg-foreground/40" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-surface shadow-2xl animate-in slide-in-from-right duration-300"
      >
        <header className="flex h-16 shrink-0 items-center justify-between border-b px-5">
          <h2 id="cart-drawer-title" className="text-lg font-semibold">
            Кошик{lines.length > 0 && <span className="ml-2 text-sm font-normal text-muted-foreground">({lines.length})</span>}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Закрити кошик"
            className="grid size-10 place-items-center rounded-md hover:bg-muted"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-secondary text-secondary-foreground">
              <ShoppingBag className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <p className="font-medium">Кошик порожній</p>
              <p className="text-sm text-muted-foreground">Додайте товари з каталогу, і вони з’являться тут.</p>
            </div>
            <Link href="/catalog" onClick={closeCart} className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              Перейти до каталогу
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-5">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-4 py-4">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image src={line.product.image} alt="" fill sizes="80px" className="object-contain p-2" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${line.product.slug}`}
                          onClick={closeCart}
                          className="line-clamp-2 text-sm font-medium hover:text-primary"
                        >
                          {line.product.name}
                        </Link>
                        {line.variant && <p className="text-xs text-muted-foreground">{line.variant.label}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(line.key)}
                        aria-label={`Видалити ${line.product.name}`}
                        className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <QuantityStepper
                        size="sm"
                        label={`Кількість: ${line.product.name}`}
                        value={line.quantity}
                        disabled={!line.inStock}
                        onChange={(quantity) => setCartQuantity(line.key, quantity)}
                      />
                      <span className="text-sm font-semibold tabular-nums">{formatPrice(line.lineTotal)}</span>
                    </div>
                    {!line.inStock && <p className="text-xs font-medium text-destructive">Немає в наявності</p>}
                  </div>
                </li>
              ))}
            </ul>

            <footer className="flex shrink-0 flex-col gap-4 border-t bg-background p-5">
              <p className="text-sm text-muted-foreground">
                {remainingForFreeDelivery > 0
                  ? `До безкоштовної доставки бракує ${formatPrice(remainingForFreeDelivery)}`
                  : 'Доставка для вас безкоштовна'}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Разом</span>
                <span className="text-lg font-semibold tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <Link href="/checkout" onClick={closeCart} className={buttonVariants({ size: 'lg', className: 'h-11 w-full text-sm' })}>
                Оформити замовлення
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
