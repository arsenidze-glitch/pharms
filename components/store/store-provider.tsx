'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { lineKey, type CartLine } from '@/lib/data/queries'

const MAX_QUANTITY = 99
const MAX_COMPARE_ITEMS = 4
const MAX_RECENTLY_VIEWED = 8
const MAX_RECENT_SEARCHES = 6
const TOAST_DURATION_MS = 3200

type StoreState = {
  cart: CartLine[]
  favorites: string[]
  compare: string[]
  recentlyViewed: string[]
  recentSearches: string[]
}

type StoreAction =
  | { type: 'cart/add'; productSlug: string; variantId?: string; quantity: number }
  | { type: 'cart/set'; key: string; quantity: number }
  | { type: 'cart/remove'; key: string }
  | { type: 'favorites/toggle'; productSlug: string }
  | { type: 'compare/toggle'; productSlug: string }
  | { type: 'viewed/add'; productSlug: string }
  | { type: 'search/add'; query: string }

export type Toast = { id: number; message: string }

type StoreContextValue = StoreState & {
  cartCount: number
  toasts: Toast[]
  isCartOpen: boolean
  addToCart: (productSlug: string, variantId?: string, quantity?: number) => void
  setCartQuantity: (key: string, quantity: number) => void
  removeFromCart: (key: string) => void
  isFavorite: (productSlug: string) => boolean
  toggleFavorite: (productSlug: string) => void
  isInCompare: (productSlug: string) => boolean
  toggleCompare: (productSlug: string) => void
  trackView: (productSlug: string) => void
  saveSearch: (query: string) => void
  openCart: () => void
  closeCart: () => void
  dismissToast: (id: number) => void
  notify: (message: string) => void
}

const initialState: StoreState = {
  cart: [],
  favorites: [],
  compare: [],
  recentlyViewed: [],
  recentSearches: [],
}

const StoreContext = createContext<StoreContextValue | null>(null)

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)))
}

function toggleItem(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((value) => value !== item) : [...list, item]
}

function reducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case 'cart/add': {
      const key = lineKey(action.productSlug, action.variantId)
      const exists = state.cart.some((line) => line.key === key)
      if (!exists) {
        return {
          ...state,
          cart: [
            ...state.cart,
            {
              key,
              productSlug: action.productSlug,
              variantId: action.variantId,
              quantity: clampQuantity(action.quantity),
            },
          ],
        }
      }
      return {
        ...state,
        cart: state.cart.map((line) =>
          line.key === key ? { ...line, quantity: clampQuantity(line.quantity + action.quantity) } : line,
        ),
      }
    }
    case 'cart/set':
      return {
        ...state,
        cart: state.cart.map((line) =>
          line.key === action.key ? { ...line, quantity: clampQuantity(action.quantity) } : line,
        ),
      }
    case 'cart/remove':
      return { ...state, cart: state.cart.filter((line) => line.key !== action.key) }
    case 'favorites/toggle':
      return { ...state, favorites: toggleItem(state.favorites, action.productSlug) }
    case 'compare/toggle': {
      const isListed = state.compare.includes(action.productSlug)
      if (!isListed && state.compare.length >= MAX_COMPARE_ITEMS) return state
      return { ...state, compare: toggleItem(state.compare, action.productSlug) }
    }
    case 'viewed/add':
      return {
        ...state,
        recentlyViewed: [action.productSlug, ...state.recentlyViewed.filter((slug) => slug !== action.productSlug)].slice(
          0,
          MAX_RECENTLY_VIEWED,
        ),
      }
    case 'search/add': {
      const query = action.query.trim()
      if (!query) return state
      const others = state.recentSearches.filter((item) => item.toLowerCase() !== query.toLowerCase())
      return { ...state, recentSearches: [query, ...others].slice(0, MAX_RECENT_SEARCHES) }
    }
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const nextToastId = useRef(0)

  const notify = useCallback((message: string) => {
    const id = nextToastId.current++
    setToasts((current) => [...current, { id, message }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, TOAST_DURATION_MS)
  }, [])

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])

  const addToCart = useCallback(
    (productSlug: string, variantId?: string, quantity = 1) => {
      dispatch({ type: 'cart/add', productSlug, variantId, quantity })
      setIsCartOpen(true)
    },
    [],
  )

  const setCartQuantity = useCallback((key: string, quantity: number) => {
    dispatch({ type: 'cart/set', key, quantity })
  }, [])

  const removeFromCart = useCallback(
    (key: string) => {
      dispatch({ type: 'cart/remove', key })
      notify('Товар видалено з кошика')
    },
    [notify],
  )

  const isFavorite = useCallback((productSlug: string) => state.favorites.includes(productSlug), [state.favorites])

  const toggleFavorite = useCallback(
    (productSlug: string) => {
      const wasFavorite = state.favorites.includes(productSlug)
      dispatch({ type: 'favorites/toggle', productSlug })
      notify(wasFavorite ? 'Прибрано з обраного' : 'Додано в обране')
    },
    [state.favorites, notify],
  )

  const isInCompare = useCallback((productSlug: string) => state.compare.includes(productSlug), [state.compare])

  const toggleCompare = useCallback(
    (productSlug: string) => {
      const isListed = state.compare.includes(productSlug)
      if (!isListed && state.compare.length >= MAX_COMPARE_ITEMS) {
        notify(`Можна порівняти до ${MAX_COMPARE_ITEMS} товарів. Приберіть один, щоб додати інший`)
        return
      }
      dispatch({ type: 'compare/toggle', productSlug })
      notify(isListed ? 'Прибрано з порівняння' : 'Додано до порівняння')
    },
    [state.compare, notify],
  )

  const trackView = useCallback((productSlug: string) => {
    dispatch({ type: 'viewed/add', productSlug })
  }, [])

  const saveSearch = useCallback((query: string) => {
    dispatch({ type: 'search/add', query })
  }, [])

  const cartCount = useMemo(() => state.cart.reduce((sum, line) => sum + line.quantity, 0), [state.cart])

  const value = useMemo<StoreContextValue>(
    () => ({
      ...state,
      cartCount,
      toasts,
      isCartOpen,
      addToCart,
      setCartQuantity,
      removeFromCart,
      isFavorite,
      toggleFavorite,
      isInCompare,
      toggleCompare,
      trackView,
      saveSearch,
      openCart,
      closeCart,
      dismissToast,
      notify,
    }),
    [
      state,
      cartCount,
      toasts,
      isCartOpen,
      addToCart,
      setCartQuantity,
      removeFromCart,
      isFavorite,
      toggleFavorite,
      isInCompare,
      toggleCompare,
      trackView,
      saveSearch,
      openCart,
      closeCart,
      dismissToast,
      notify,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within StoreProvider')
  }
  return context
}

export { MAX_COMPARE_ITEMS, MAX_QUANTITY }
