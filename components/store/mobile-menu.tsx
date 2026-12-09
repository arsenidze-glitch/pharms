'use client'

import Link from 'next/link'
import { ChevronDown, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getCategoryIcon } from '@/lib/category-icons'
import { getCategories } from '@/lib/data/queries'
import { siteNavLinks } from '@/lib/site'
import { cn } from '@/lib/utils'

export function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const categories = getCategories()
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Меню" className="fixed inset-0 z-50 lg:hidden">
      <button type="button" aria-label="Закрити меню" onClick={onClose} className="absolute inset-0 bg-foreground/40" />
      <div className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-surface shadow-2xl animate-in slide-in-from-left duration-300">
        <div className="flex h-16 shrink-0 items-center justify-between border-b px-5">
          <span className="text-lg font-semibold">Меню</span>
          <button type="button" onClick={onClose} aria-label="Закрити меню" className="grid size-10 place-items-center rounded-md hover:bg-muted">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Мобільне меню" className="flex-1 overflow-y-auto p-3">
          <p className="px-3 pb-2 pt-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">Каталог</p>
          <ul className="flex flex-col">
            {categories.map((category) => {
              const Icon = getCategoryIcon(category.slug)
              const isExpanded = expandedSlug === category.slug
              return (
                <li key={category.slug}>
                  <div className="flex items-center">
                    <Link
                      href={`/catalog/${category.slug}`}
                      onClick={onClose}
                      className="flex flex-1 items-center gap-3 rounded-md px-3 py-3 font-medium"
                    >
                      <Icon className="size-4 text-primary" aria-hidden="true" />
                      {category.name}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={`Підкатегорії: ${category.name}`}
                      onClick={() => setExpandedSlug(isExpanded ? null : category.slug)}
                      className="grid size-11 place-items-center rounded-md hover:bg-muted"
                    >
                      <ChevronDown className={cn('size-4 transition-transform', isExpanded && 'rotate-180')} aria-hidden="true" />
                    </button>
                  </div>
                  {isExpanded && (
                    <ul className="mb-2 ml-9 flex flex-col border-l pl-3">
                      {category.subcategories.map((subcategory) => (
                        <li key={subcategory.slug}>
                          <Link
                            href={`/catalog/${category.slug}?sub=${subcategory.slug}`}
                            onClick={onClose}
                            className="block rounded-md py-2.5 text-sm text-muted-foreground hover:text-foreground"
                          >
                            {subcategory.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>

          <p className="px-3 pb-2 pt-6 font-mono text-xs uppercase tracking-wide text-muted-foreground">Сторінки</p>
          <ul className="flex flex-col">
            {siteNavLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={onClose} className="block rounded-md px-3 py-3 font-medium">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
