'use client'

import { useEffect } from 'react'
import { useStore } from '@/components/store/store-provider'

export function ViewTracker({ productSlug }: { productSlug: string }) {
  const { trackView } = useStore()

  useEffect(() => {
    trackView(productSlug)
  }, [productSlug, trackView])

  return null
}
