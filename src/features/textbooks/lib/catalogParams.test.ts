import { describe, expect, it } from 'vitest'

import { parseCatalogParams, parseTextbookId, toCatalogSearch } from './catalogParams'

const parse = (search: string) => parseCatalogParams(new URLSearchParams(search))

describe('parseCatalogParams', () => {
  it('비어 있으면 기본값', () => {
    expect(parse('')).toEqual({ keyword: '', saleType: null, page: 1 })
  })

  it('정상 값', () => {
    expect(parse('q=시즌7&type=pass&page=2')).toEqual({
      keyword: '시즌7',
      saleType: 'pass',
      page: 2,
    })
  })

  it.each([
    { search: 'type=ebook', field: 'saleType', expected: null },
    { search: 'page=0', field: 'page', expected: 1 },
    { search: 'page=-3', field: 'page', expected: 1 },
    { search: 'page=1.5', field: 'page', expected: 1 },
    { search: 'page=abc', field: 'page', expected: 1 },
    { search: 'q=%20%20kice%20', field: 'keyword', expected: 'kice' },
  ])('잘못된 값 $search → $field = $expected', ({ search, field, expected }) => {
    expect(parse(search)).toMatchObject({ [field]: expected })
  })

  it('검색어는 최대 50자', () => {
    expect(parse(`q=${'가'.repeat(80)}`).keyword).toHaveLength(50)
  })
})

describe('toCatalogSearch', () => {
  it('기본값은 URL에서 뺀다', () => {
    expect(toCatalogSearch({ keyword: '', saleType: null, page: 1 })).toBe('')
  })

  it('값이 있으면 쿼리로', () => {
    expect(toCatalogSearch({ keyword: 'kice 7', saleType: 'single', page: 3 })).toBe(
      '?q=kice+7&type=single&page=3',
    )
  })

  it('parse ↔ toCatalogSearch 왕복', () => {
    const query = { keyword: '시즌7', saleType: 'pass' as const, page: 2 }
    expect(parseCatalogParams(new URLSearchParams(toCatalogSearch(query)))).toEqual(query)
  })
})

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
