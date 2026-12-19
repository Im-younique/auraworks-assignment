import { describe, expect, it } from 'vitest'

import { formatPrice } from './formatPrice'

describe('formatPrice', () => {
  it.each([
    { won: 40000, expected: '40,000원' },
    { won: 0, expected: '0원' },
    { won: 1234567, expected: '1,234,567원' },
  ])('$won → $expected', ({ won, expected }) => {
    expect(formatPrice(won)).toBe(expected)
  })
})
