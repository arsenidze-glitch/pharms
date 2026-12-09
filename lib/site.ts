export const siteConfig = {
  name: 'Pharms',
  url: 'https://pharms.com.ua',
  description:
    'Онлайн-аптека з доставкою по Україні: ліки без рецепта, вітаміни, медтехніка та засоби догляду. Фармацевт на зв’язку щодня.',
  phone: '0 800 00 00 00',
  phoneHref: 'tel:+380800000000',
  email: 'info@pharms.com.ua',
  workHours: 'щодня 8:00–22:00',
  address: 'м. Київ, вул. Прикладна, 1',
  freeDeliveryFrom: 500,
} as const

export const siteNavLinks = [
  { href: '/promotions', label: 'Акції' },
  { href: '/brands', label: 'Бренди' },
  { href: '/blog', label: 'Блог' },
  { href: '/delivery', label: 'Доставка і оплата' },
  { href: '/contacts', label: 'Контакти' },
] as const
