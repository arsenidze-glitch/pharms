const UK_MONTHS_GENITIVE = [
  'січня',
  'лютого',
  'березня',
  'квітня',
  'травня',
  'червня',
  'липня',
  'серпня',
  'вересня',
  'жовтня',
  'листопада',
  'грудня',
] as const

/**
 * Formats locale-independent output so server render and client hydration match.
 * Intl output differs between Node and browsers, which causes hydration mismatches.
 */
export function formatPrice(value: number): string {
  const digits = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')
  return `${digits} ₴`
}

export function formatDate(iso: string): string {
  const date = new Date(iso)
  return `${date.getUTCDate()} ${UK_MONTHS_GENITIVE[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

export function discountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round((1 - price / oldPrice) * 100)
}

/** Ukrainian plural forms: [1 item, 2-4 items, 5+ items]. */
export function pluralize(count: number, forms: [string, string, string]): string {
  const absolute = Math.abs(count) % 100
  const last = absolute % 10
  if (absolute > 10 && absolute < 20) return forms[2]
  if (last === 1) return forms[0]
  if (last > 1 && last < 5) return forms[1]
  return forms[2]
}
