'use client'

import Link from 'next/link'
import { Heart, Menu, Scale, ShoppingBag, User, type LucideIcon } from 'lucide-react'
import { useCallback, useState } from 'react'
import { CategoryMegaMenu } from '@/components/store/category-mega-menu'
import { Logo } from '@/components/store/logo'
import { MobileMenu } from '@/components/store/mobile-menu'
import { SearchBox } from '@/components/store/search-box'
import { useStore } from '@/components/store/store-provider'
import { siteConfig, siteNavLinks } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  const { cartCount, favorites, compare, openCart } = useStore()

  return (
    <header className="sticky top-0 z-40 border-b bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/90">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:text-sm">
          <p className="truncate">
            Безкоштовна доставка від {siteConfig.freeDeliveryFrom} ₴ · Фармацевт на зв’язку {siteConfig.workHours}
          </p>
          <a href={siteConfig.phoneHref} className="hidden shrink-0 font-semibold hover:underline sm:inline">
            {siteConfig.phone}
          </a>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 lg:h-20 lg:gap-8">
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Відкрити меню"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="grid size-10 place-items-center rounded-md hover:bg-muted lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>

        <Logo />

        <SearchBox className="hidden flex-1 md:block md:max-w-xl" />

        <nav aria-label="Швидкі дії" className="ml-auto flex items-center gap-1 sm:gap-2">
          <HeaderLink href="/account" label="Кабінет" icon={User} />
          <HeaderLink href="/favorites" label="Обране" icon={Heart} count={favorites.length} className="hidden sm:inline-flex" />
          <HeaderLink href="/compare" label="Порівняння" icon={Scale} count={compare.length} className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={openCart}
            aria-label={`Кошик, товарів: ${cartCount}`}
            className="relative inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-sm font-medium hover:bg-muted"
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            <span className="hidden xl:inline">Кошик</span>
            {cartCount > 0 && <CountBadge count={cartCount} />}
          </button>
        </nav>
      </div>

      <div className="px-4 pb-3 md:hidden">
        <SearchBox />
      </div>

      <div className="hidden border-t lg:block">
        <div className="mx-auto flex h-12 max-w-7xl items-center gap-6 px-4">
          <CategoryMegaMenu />
          <nav aria-label="Основна навігація" className="flex items-center gap-6 text-sm font-medium">
            {siteNavLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </header>
  )
}

function HeaderLink({
  href,
  label,
  icon: Icon,
  count,
  className,
}: {
  href: string
  label: string
  icon: LucideIcon
  count?: number
  className?: string
}) {
  return (
    <Link
      href={href}
      aria-label={count !== undefined ? `${label}, ${count}` : label}
      className={cn('relative inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-sm font-medium hover:bg-muted', className)}
    >
      <Icon className="size-5" aria-hidden="true" />
      <span className="hidden xl:inline">{label}</span>
      {count ? <CountBadge count={count} /> : null}
    </Link>
  )
}

function CountBadge({ count }: { count: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-semibold tabular-nums text-accent-foreground"
    >
      {count}
    </span>
  )
}
