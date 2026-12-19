import { describe, expect, it } from 'vitest'

import { parseCatalogParams, toCatalogSearch } from './catalogParams'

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
    // 지수 표기·안전 범위 밖 정수: 요청 offset이 1.2e+21처럼 나가 Supabase가 첫 페이지를 돌려준다
    { search: 'page=1e21', field: 'page', expected: 1 },
    { search: 'page=9007199254740993', field: 'page', expected: 1 },
    { search: 'q=%20%20kice%20', field: 'keyword', expected: 'kice' },
  ])('잘못된 값 $search → $field = $expected', ({ search, field, expected }) => {
    expect(parse(search)).toMatchObject({ [field]: expected })
  })

  it('검색어는 최대 50자', () => {
    expect(parse(`q=${'가'.repeat(80)}`).keyword).toHaveLength(50)
  })

  it('50자로 자를 때 이모지를 반으로 쪼개지 않는다', () => {
    const keyword = parse(`q=${encodeURIComponent('a'.repeat(49) + '😀😀')}`).keyword
    expect(keyword).toBe('a'.repeat(49) + '😀')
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
