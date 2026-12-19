import { clampQuantity } from '@/shared/lib/quantity'

import type { CartItem, CartItemInput } from '../types'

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

const isCartItem = (value: unknown): value is CartItem => {
  if (typeof value !== 'object' || value === null) return false
  const { textbookId, title, coverImageUrl, unitPrice, quantity } = value as Record<string, unknown>
  return (
    typeof textbookId === 'number' &&
    typeof title === 'string' &&
    typeof coverImageUrl === 'string' &&
    typeof unitPrice === 'number' &&
    typeof quantity === 'number'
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
