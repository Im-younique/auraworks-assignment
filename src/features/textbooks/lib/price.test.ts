import { describe, expect, it } from 'vitest'

import { formatPrice, getDiscountRate, getPriceDisplay } from './price'

describe('formatPrice', () => {
  it.each([
    { won: 40000, expected: '40,000원' },
    { won: 0, expected: '0원' },
    { won: 1234567, expected: '1,234,567원' },
  ])('$won → $expected', ({ won, expected }) => {
    expect(formatPrice(won)).toBe(expected)
  })
})

describe('getDiscountRate', () => {
  it.each([
    { price: 76000, salePrice: 64800, expected: 15 }, // 14.7% → 반올림
    { price: 76000, salePrice: 72200, expected: 5 },
    { price: 10000, salePrice: 8550, expected: 15 }, // 14.5% → 반올림해 올림
    { price: 10000, salePrice: 8560, expected: 14 }, // 14.4% → 내림
    { price: 40000, salePrice: null, expected: 0 },
    { price: 40000, salePrice: 40000, expected: 0 },
    { price: 40000, salePrice: 50000, expected: 0 }, // 판매가가 더 비싸면 할인 아님
    { price: 0, salePrice: 0, expected: 0 },
  ])('$price → $salePrice = $expected%', ({ price, salePrice, expected }) => {
    expect(getDiscountRate(price, salePrice)).toBe(expected)
  })
})

describe('getPriceDisplay', () => {
  it('할인이 있으면 판매가를 최종가로', () => {
    expect(getPriceDisplay(76000, 64800)).toEqual({
      hasDiscount: true,
      finalPrice: 64800,
      originalPrice: 76000,
      discountRate: 15,
    })
  })

  it('할인이 없으면 정가를 최종가로', () => {
    expect(getPriceDisplay(40000, null)).toMatchObject({ hasDiscount: false, finalPrice: 40000 })
  })

  it('반올림해 0%가 되는 아주 작은 할인은 표시하지 않음', () => {
    expect(getPriceDisplay(100000, 99900)).toMatchObject({ hasDiscount: false, finalPrice: 100000 })
  })
})
