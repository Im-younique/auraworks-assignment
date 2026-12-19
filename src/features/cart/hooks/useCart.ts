import { useSyncExternalStore } from 'react'

import type { CartItemInput } from '@/features/cart/types'
import { addCartItem, removeCartItem, setCartItemQuantity } from '@/features/cart/lib/cartItems'
import { cartStore } from '@/features/cart/lib/cartStore'

const actions = {
  add: (input: CartItemInput, quantity: number) =>
    cartStore.update((items) => addCartItem(items, input, quantity)),
  setQuantity: (textbookId: number, quantity: number) =>
    cartStore.update((items) => setCartItemQuantity(items, textbookId, quantity)),
  remove: (textbookId: number) => cartStore.update((items) => removeCartItem(items, textbookId)),
}

// items가 null이면 아직 브라우저 저장소를 읽기 전(서버 렌더링·하이드레이션 중)
export const useCart = () => {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  )
  return { items, ...actions }
}
