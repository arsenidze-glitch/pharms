import { Minus, Plus } from 'lucide-react'
import { MAX_QUANTITY } from '@/components/store/store-provider'
import { cn } from '@/lib/utils'

type QuantityStepperProps = {
  value: number
  onChange: (value: number) => void
  label: string
  size?: 'sm' | 'md'
  disabled?: boolean
  className?: string
}

const stepButtonClass =
  'grid place-items-center text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:text-muted-foreground/50 focus-visible:outline-2 focus-visible:outline-primary'

export function QuantityStepper({ value, onChange, label, size = 'md', disabled, className }: QuantityStepperProps) {
  const isSmall = size === 'sm'

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'inline-flex items-center overflow-hidden rounded-md border bg-surface',
        isSmall ? 'h-8' : 'h-10',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={disabled || value <= 1}
        aria-label="Зменшити кількість"
        className={cn(stepButtonClass, isSmall ? 'size-8' : 'size-10')}
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <output aria-live="polite" className={cn('text-center font-medium tabular-nums', isSmall ? 'min-w-8 text-sm' : 'min-w-10 text-sm')}>
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={disabled || value >= MAX_QUANTITY}
        aria-label="Збільшити кількість"
        className={cn(stepButtonClass, isSmall ? 'size-8' : 'size-10')}
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
