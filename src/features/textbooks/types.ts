// 판매 유형: DB 값과 화면 표기
export const SALE_TYPES = ['pass', 'single'] as const
export type SaleType = (typeof SALE_TYPES)[number]

export const SALE_TYPE_LABEL: Record<SaleType, string> = {
  pass: '패스',
  single: '단품',
}

export const isSaleType = (value: unknown): value is SaleType =>
  typeof value === 'string' && (SALE_TYPES as readonly string[]).includes(value)

// 화면에서 쓰는 교재. DB 컬럼(snake_case)은 api/textbooks.ts에서 이 형태로 바꾼다.
export type Textbook = {
  id: number
  title: string
  saleType: SaleType
  price: number // 정가
  salePrice: number | null // 할인가. 없으면 정가 판매
  coverImageUrl: string
}

// 상세 화면용 — 목록 필드 + 과목·부제·설명
export type TextbookDetail = Textbook & {
  subject: string
  subtitle: string | null
  description: string | null
}

// 목록 조회 조건 — URL 쿼리(q·type·page)와 1:1
export type CatalogQuery = {
  keyword: string
  saleType: SaleType | null
  page: number
}

export type TextbookPage = {
  items: Textbook[]
  totalCount: number
  // 요청한 페이지가 마지막 페이지보다 뒤인 경우(URL을 직접 고친 경우 등)
  isOutOfRange: boolean
}
