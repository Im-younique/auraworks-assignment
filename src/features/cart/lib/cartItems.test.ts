import { describe, expect, it } from 'vitest'

import type { CartItem } from '@/features/cart/types'
import {
  addCartItem,
  getCartTotal,
  parseCartItems,
  removeCartItem,
  setCartItemQuantity,
} from './cartItems'

const book = { textbookId: 1, title: '시즌7', coverImageUrl: '/a.webp', unitPrice: 64800 }
const other = { textbookId: 2, title: '시즌6', coverImageUrl: '/b.webp', unitPrice: 40000 }

describe('addCartItem', () => {
  it('새 교재는 뒤에 추가한다', () => {
    expect(addCartItem([], book, 2)).toEqual([{ ...book, quantity: 2 }])
  })

  it('이미 담긴 교재는 수량을 더하고, 최대 99를 넘지 않는다', () => {
    const items = addCartItem([{ ...book, quantity: 98 }], book, 5)
    expect(items).toEqual([{ ...book, quantity: 99 }])
  })

  it('담을 때의 정보(가격 등)로 갱신한다', () => {
    const items = addCartItem([{ ...book, quantity: 1 }], { ...book, unitPrice: 60000 }, 1)
    expect(items[0]).toMatchObject({ unitPrice: 60000, quantity: 2 })
  })
})

describe('setCartItemQuantity · removeCartItem · getCartTotal', () => {
  const items: CartItem[] = [
    { ...book, quantity: 2 },
    { ...other, quantity: 1 },
  ]

  it('수량을 1~99로 맞춰 바꾼다', () => {
    expect(setCartItemQuantity(items, 1, 0)[0]?.quantity).toBe(1)
    expect(setCartItemQuantity(items, 1, 5)[0]?.quantity).toBe(5)
  })

  it('교재를 뺀다', () => {
    expect(removeCartItem(items, 1)).toEqual([{ ...other, quantity: 1 }])
  })

  it('총액 = 판매가 × 수량의 합', () => {
    expect(getCartTotal(items)).toBe(64800 * 2 + 40000)
  })
})

describe('parseCartItems (localStorage 값 검사)', () => {
  it.each([
    { name: '빈 값', raw: null, expected: [] },
    { name: 'JSON 아님', raw: '{', expected: [] },
    { name: '배열 아님', raw: '{}', expected: [] },
  ])('$name → 빈 장바구니', ({ raw, expected }) => {
    expect(parseCartItems(raw)).toEqual(expected)
  })

  it('형태가 맞는 항목만 남기고 수량은 범위로 맞춘다', () => {
    const raw = JSON.stringify([
      { ...book, quantity: 150 },
      { textbookId: '2', title: 'x' },
    ])
    expect(parseCartItems(raw)).toEqual([{ ...book, quantity: 99 }])
  })

  it('저장된 값이 형태는 맞아도 쓸 수 없는 값(음수 가격·외부 이미지 주소·소수 수량)인 항목은 버린다', () => {
    const valid = {
      textbookId: 1,
      title: 'A',
      coverImageUrl: '/images/a.webp',
      unitPrice: 1000,
      quantity: 1,
    }
    const raw = JSON.stringify([
      valid,
      { ...valid, textbookId: 2, unitPrice: -5000 },
      { ...valid, textbookId: 3, coverImageUrl: 'https://evil.example.com/x.png' },
      { ...valid, textbookId: 4, quantity: 1.5 },
      { ...valid, textbookId: 5, coverImageUrl: '' },
    ])
    expect(parseCartItems(raw).map((item) => item.textbookId)).toEqual([1, 5])
  })
})
