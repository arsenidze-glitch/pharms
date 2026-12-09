import type { Metadata, Viewport } from 'next'
import { Geist_Mono, Onest } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { CartDrawer } from '@/components/store/cart-drawer'
import { MobileNav } from '@/components/store/mobile-nav'
import { SiteFooter } from '@/components/store/site-footer'
import { SiteHeader } from '@/components/store/site-header'
import { StoreProvider } from '@/components/store/store-provider'
import { ToastRegion } from '@/components/store/toast-region'
import { siteConfig } from '@/lib/site'

const onest = Onest({ subsets: ['cyrillic', 'latin'], variable: '--font-onest', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Pharms — онлайн-аптека з доставкою по Україні',
    template: '%s | Pharms',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    locale: 'uk_UA',
    url: siteConfig.url,
    title: 'Pharms — онлайн-аптека з доставкою по Україні',
    description: siteConfig.description,
  },
}

export const viewport: Viewport = {
  themeColor: '#0f5c57',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className="bg-background">
      <body className={`${onest.variable} ${geistMono.variable} font-sans antialiased`}>
        <StoreProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:shadow-lg"
          >
            Перейти до вмісту
          </a>
          <SiteHeader />
          <main id="main" className="min-h-[70vh]">
            {children}
          </main>
          <SiteFooter />
          <MobileNav />
          <CartDrawer />
          <ToastRegion />
        </StoreProvider>
        <Analytics />
      </body>
    </html>
  )
}
