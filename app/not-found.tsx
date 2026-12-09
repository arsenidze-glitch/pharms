import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start gap-5 px-4 py-24">
      <p className="font-mono text-sm text-primary">Помилка 404</p>
      <h1 className="text-balance text-3xl font-semibold sm:text-4xl">Сторінку не знайдено</h1>
      <p className="leading-relaxed text-muted-foreground">
        Можливо, посилання застаріло або товар більше не продається. Скористайтеся пошуком або каталогом.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className={buttonVariants()}>
          На головну
        </Link>
        <Link href="/catalog" className={buttonVariants({ variant: 'outline' })}>
          До каталогу
        </Link>
      </div>
    </main>
  )
}
