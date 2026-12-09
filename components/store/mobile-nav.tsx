'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, LayoutGrid, Search, ShoppingBag, User, type LucideIcon } from 'lucide-react'
import { useStore } from '@/components/store/store-provider'
import { cn } from '@/lib/utils'

const navItems: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/catalog', label: 'Каталог', icon: LayoutGrid },
  { href: '/search', label: 'Пошук', icon: Search },
  { href: '/favorites', label: 'Обране', icon: Heart },
  { href: '/account', label: 'Кабінет', icon: User },
]

export function MobileNav() {
  const pathname = usePathname()
  const { cartCount, openCart } = useStore()

  return (
    <nav aria-label="Мобільна навігація" className="fixed inset-x-0 bottom-0 z-40 border-t bg-surface/95 backdrop-blur md:hidden">
      <ul className="grid grid-cols-5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium',
                  isActive ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
              </Link>
            </li>
          )
        })}
        <li>
          <button
            type="button"
            onClick={openCart}
            className="flex h-16 w-full flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground"
          >
            <span className="relative">
              <ShoppingBag className="size-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[11px] font-semibold text-accent-foreground">
                  {cartCount}
                </span>
              )}
            </span>
            Кошик
          </button>
        </li>
      </ul>
    </nav>
  )
}
