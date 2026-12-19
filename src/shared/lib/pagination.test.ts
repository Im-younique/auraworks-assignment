import { describe, expect, it } from 'vitest'

import { getPageNumbers, getTotalPages } from './pagination'

describe('getPageNumbers', () => {
  it.each([
    { current: 1, total: 3, expected: [1, 2, 3] },
    { current: 1, total: 10, expected: [1, 2, 3, 4, 5] },
    { current: 5, total: 10, expected: [3, 4, 5, 6, 7] },
    { current: 10, total: 10, expected: [6, 7, 8, 9, 10] },
    { current: 2, total: 2, expected: [1, 2] },
    { current: 1, total: 0, expected: [] },
  ])('current $current / total $total → $expected', ({ current, total, expected }) => {
    expect(getPageNumbers(current, total)).toEqual(expected)
  })
})

describe('getTotalPages', () => {
  it.each([
    { count: 0, size: 12, expected: 0 },
    { count: 12, size: 12, expected: 1 },
    { count: 13, size: 12, expected: 2 },
    { count: 30, size: 12, expected: 3 },
  ])('$count개를 $size개씩 → $expected페이지', ({ count, size, expected }) => {
    expect(getTotalPages(count, size)).toBe(expected)
  })
})
