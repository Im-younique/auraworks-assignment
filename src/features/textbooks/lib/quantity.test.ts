import { describe, expect, it } from 'vitest'

import { clampQuantity } from './quantity'

describe('clampQuantity', () => {
  it.each([
    { value: 1, expected: 1 },
    { value: 5, expected: 5 },
    { value: 0, expected: 1 },
    { value: -3, expected: 1 },
    { value: 100, expected: 99 },
    { value: 2.7, expected: 2 },
    { value: Number.NaN, expected: 1 },
  ])('$value → $expected', ({ value, expected }) => {
    expect(clampQuantity(value)).toBe(expected)
  })
})
