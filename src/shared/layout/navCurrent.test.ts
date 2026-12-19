import { describe, expect, it } from 'vitest'

import { getNavCurrent } from './navCurrent'

describe('getNavCurrent', () => {
  it.each([
    { pathname: '/', expected: 'page' },
    { pathname: '/textbooks/29', expected: 'true' },
    { pathname: '/no-such-page', expected: undefined },
    { pathname: '/textbooksx', expected: undefined },
  ])('$pathname → $expected', ({ pathname, expected }) => {
    expect(getNavCurrent(pathname, '/', ['/textbooks/'])).toBe(expected)
  })
})
