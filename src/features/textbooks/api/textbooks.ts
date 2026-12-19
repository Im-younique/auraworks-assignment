import { getSupabaseClient } from '@/shared/lib/supabase/client'

import { PAGE_SIZE } from '@/features/textbooks/constants'
import {
  isSaleType,
  type CatalogQuery,
  type Textbook,
  type TextbookDetail,
  type TextbookPage,
} from '@/features/textbooks/types'

// 교재 데이터 접근은 이 파일에만 둔다. 백엔드를 바꿔도 훅·컴포넌트는 그대로 쓸 수 있게
// DB 행(snake_case)을 화면 타입(Textbook)으로 바꿔서 돌려준다.

const LIST_COLUMNS = 'id, title, sale_type, price, sale_price, cover_image_url'
const DETAIL_COLUMNS = `${LIST_COLUMNS}, subject, subtitle, description`

// 범위를 벗어난 페이지(예: 마지막 페이지보다 큰 page)를 요청했을 때 PostgREST 오류 코드
const RANGE_NOT_SATISFIABLE = 'PGRST103'

// LIKE 패턴의 특수 문자를 글자 그대로 검색하도록 이스케이프.
// PostgREST는 `*`도 `%`처럼 쓰므로(URL에 %를 쓰기 번거로워서) 함께 이스케이프한다.
export const escapeLikePattern = (keyword: string) => keyword.replace(/[\\%_*]/g, '\\$&')

// 외부(DB)에서 온 값은 형태를 확인하고 쓴다. 형태가 다른 행은 화면에서 뺀다.
const toTextbook = (row: Record<string, unknown>): Textbook | null => {
  const { id, title, sale_type, price, sale_price, cover_image_url } = row
  if (
    typeof id !== 'number' ||
    typeof title !== 'string' ||
    !isSaleType(sale_type) ||
    typeof price !== 'number' ||
    (sale_price !== null && typeof sale_price !== 'number') ||
    typeof cover_image_url !== 'string'
  ) {
    return null
  }
  return {
    id,
    title,
    saleType: sale_type,
    price,
    salePrice: sale_price,
    coverImageUrl: cover_image_url,
  }
}

export const fetchTextbooks = async (
  { keyword, saleType, page }: CatalogQuery,
  signal?: AbortSignal,
): Promise<TextbookPage> => {
  const from = (page - 1) * PAGE_SIZE

  let query = getSupabaseClient()
    .from('textbooks')
    .select(LIST_COLUMNS, { count: 'exact' })
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(from, from + PAGE_SIZE - 1)

  if (keyword) query = query.ilike('title', `%${escapeLikePattern(keyword)}%`)
  if (saleType) query = query.eq('sale_type', saleType)
  if (signal) query = query.abortSignal(signal)

  const { data, error, count } = await query

  if (error?.code === RANGE_NOT_SATISFIABLE) {
    return { items: [], totalCount: count ?? 0, isOutOfRange: true }
  }
  if (error) throw new Error(error.message)

  const items = (data ?? [])
    .map((row) => toTextbook(row))
    .filter((textbook): textbook is Textbook => textbook !== null)

  const totalCount = count ?? items.length
  // 오류 없이 빈 배열이 오는 경우도 같은 뜻으로 처리
  return { items, totalCount, isOutOfRange: page > 1 && items.length === 0 && totalCount > 0 }
}

const isNullableString = (value: unknown): value is string | null =>
  value === null || typeof value === 'string'

const toTextbookDetail = (row: Record<string, unknown>): TextbookDetail | null => {
  const textbook = toTextbook(row)
  const { subject, subtitle, description } = row
  if (!textbook || typeof subject !== 'string') return null
  if (!isNullableString(subtitle) || !isNullableString(description)) return null
  return { ...textbook, subject, subtitle, description }
}

// 단건 조회. 없는 id면 null(화면에서 "찾을 수 없음").
export const fetchTextbook = async (
  id: number,
  signal?: AbortSignal,
): Promise<TextbookDetail | null> => {
  let query = getSupabaseClient().from('textbooks').select(DETAIL_COLUMNS).eq('id', id)
  if (signal) query = query.abortSignal(signal)

  const { data, error } = await query.maybeSingle()
  if (error) throw new Error(error.message)
  return data ? toTextbookDetail(data) : null
}
