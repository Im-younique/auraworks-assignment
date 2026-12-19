import { describe, expect, it } from 'vitest'

import { escapeLikePattern } from './textbooks'

describe('escapeLikePattern', () => {
  it.each([
    { keyword: '시즌7', expected: '시즌7' },
    { keyword: '100%', expected: '100\\%' },
    { keyword: 'a_b', expected: 'a\\_b' },
    { keyword: 'a\\b', expected: 'a\\\\b' },
  ])('$keyword → $expected', ({ keyword, expected }) => {
    expect(escapeLikePattern(keyword)).toBe(expected)
  })
})
