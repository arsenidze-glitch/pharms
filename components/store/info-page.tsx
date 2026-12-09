import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/store/breadcrumbs'

export function InfoPage({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-10 lg:py-14">
      <Breadcrumbs items={[{ label: title }]} />
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        {lead && <p className="text-lg leading-relaxed text-muted-foreground">{lead}</p>}
      </header>
      <div className="flex flex-col gap-10 leading-relaxed">{children}</div>
    </div>
  )
}

export function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 text-muted-foreground">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      {children}
    </section>
  )
}
