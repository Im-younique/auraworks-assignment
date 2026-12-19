import { isSaleType, type CatalogQuery } from '../types'

// URL 쿼리 ↔ 목록 조회 조건. URL은 사용자가 고칠 수 있으므로 값을 검사해 안전한 기본값으로 바꾼다.
export const KEYWORD_MAX_LENGTH = 50

type ReadableParams = { get: (name: string) => string | null }

export const parseCatalogParams = (params: ReadableParams): CatalogQuery => {
  const keyword = (params.get('q') ?? '').trim().slice(0, KEYWORD_MAX_LENGTH)
  const type = params.get('type')
  const page = Number(params.get('page'))

  return {
    keyword,
    saleType: isSaleType(type) ? type : null,
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  }
}

// 기본값(빈 검색어·전체·1페이지)은 URL에서 뺀다 → 첫 화면 주소가 깔끔하게 '/'
export const toCatalogSearch = ({ keyword, saleType, page }: CatalogQuery) => {
  const params = new URLSearchParams()
  if (keyword) params.set('q', keyword)
  if (saleType) params.set('type', saleType)
  if (page > 1) params.set('page', String(page))
  const search = params.toString()
  return search ? `?${search}` : ''
}

// 주소의 id 문자열 → 양의 정수, 아니면 null
export const parseTextbookId = (value: unknown) => {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return null
  const id = Number(value)
  return Number.isSafeInteger(id) && id > 0 ? id : null
}
