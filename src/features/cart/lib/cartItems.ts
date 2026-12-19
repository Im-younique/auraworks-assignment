import { clampQuantity } from '@/shared/lib/quantity'

import type { CartItem, CartItemInput } from '@/features/cart/types'

// 장바구니 계산은 순수 함수로 둔다 — 저장(localStorage)·화면과 떼어 테스트한다.

export const addCartItem = (items: CartItem[], input: CartItemInput, quantity: number) => {
  const existing = items.find((item) => item.textbookId === input.textbookId)
  if (!existing) return [...items, { ...input, quantity: clampQuantity(quantity) }]
  return items.map((item) =>
    item.textbookId === input.textbookId
      ? { ...input, quantity: clampQuantity(item.quantity + quantity) }
      : item,
  )
}

export const setCartItemQuantity = (items: CartItem[], textbookId: number, quantity: number) =>
  items.map((item) =>
    item.textbookId === textbookId ? { ...item, quantity: clampQuantity(quantity) } : item,
  )

export const removeCartItem = (items: CartItem[], textbookId: number) =>
  items.filter((item) => item.textbookId !== textbookId)

export const getCartTotal = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)

const isNonNegativeInteger = (value: unknown): value is number =>
  Number.isSafeInteger(value) && (value as number) >= 0

// 형태뿐 아니라 화면에 그대로 써도 되는 값인지까지 본다:
// 가격·수량은 0 이상 정수, 표지는 비었거나 이 사이트의 경로(/images/…)만 — 외부 주소는 next/image가 거부한다.
const isCartItem = (value: unknown): value is CartItem => {
  if (typeof value !== 'object' || value === null) return false
  const { textbookId, title, coverImageUrl, unitPrice, quantity } = value as Record<string, unknown>
  return (
    isNonNegativeInteger(textbookId) &&
    typeof title === 'string' &&
    typeof coverImageUrl === 'string' &&
    (coverImageUrl === '' || (coverImageUrl.startsWith('/') && !coverImageUrl.startsWith('//'))) &&
    isNonNegativeInteger(unitPrice) &&
    isNonNegativeInteger(quantity)
  )
}

// localStorage 값은 사용자가 고치거나 예전 형식일 수 있으므로 검사해서 쓴다.
export const parseCartItems = (raw: string | null): CartItem[] => {
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((value) => isCartItem(value))
      .map((item) => ({ ...item, quantity: clampQuantity(item.quantity) }))
  } catch {
    return []
  }
}
