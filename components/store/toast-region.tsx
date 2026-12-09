'use client'

import { CircleCheck } from 'lucide-react'
import { useStore } from '@/components/store/store-provider'

export function ToastRegion() {
  const { toasts } = useStore()

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-24 z-[60] flex flex-col items-center gap-2 md:inset-x-auto md:bottom-6 md:right-6 md:items-end"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex max-w-sm items-center gap-2.5 rounded-lg bg-foreground px-4 py-3 text-sm text-background shadow-lg animate-in fade-in slide-in-from-bottom-2"
        >
          <CircleCheck className="size-4 shrink-0 text-secondary" aria-hidden="true" />
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  )
}
