import { describe, expect, it } from 'vitest'

import { parseTextbookId } from './textbookId'

describe('parseTextbookId', () => {
  it.each([
    { value: '12', expected: 12 },
    { value: '0', expected: null },
    { value: '-1', expected: null },
    { value: '1.5', expected: null },
    { value: 'abc', expected: null },
    { value: '99999999999999999999', expected: null },
    { value: undefined, expected: null },
    { value: ['1'], expected: null },
  ])('$value → $expected', ({ value, expected }) => {
    expect(parseTextbookId(value)).toBe(expected)
  })
})
