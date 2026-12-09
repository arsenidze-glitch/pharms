import { Activity, Baby, Droplets, Leaf, type LucideIcon, Pill, Smile } from 'lucide-react'

const categoryIcons: Record<string, LucideIcon> = {
  'likarski-zasoby': Pill,
  'vitaminy-bads': Leaf,
  'dogliad-za-shkiroyu': Droplets,
  medtekhnika: Activity,
  'mama-i-malyk': Baby,
  'hyhiyena-rota': Smile,
}

export function getCategoryIcon(slug: string): LucideIcon {
  return categoryIcons[slug] ?? Pill
}
