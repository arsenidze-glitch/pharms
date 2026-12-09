import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Pharms, на головну" className={cn('group inline-flex items-center gap-2.5 rounded-md', className)}>
      <span aria-hidden="true" className="relative grid size-9 shrink-0 place-items-center rounded-lg bg-primary">
        <span className="absolute h-4 w-1.5 rounded-full bg-primary-foreground" />
        <span className="absolute h-1.5 w-4 rounded-full bg-primary-foreground" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-semibold tracking-tight">Pharms</span>
        <span className="mt-1 font-mono text-xs text-muted-foreground">онлайн-аптека</span>
      </span>
    </Link>
  )
}
