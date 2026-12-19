import type { CatalogQuery } from './types'

// 목록·상세가 함께 쓰는 TanStack Query 키. 키를 한곳에 모아 두면 나중에 교재가 바뀌었을 때
// textbookKeys.all 하나로 목록·상세 캐시를 함께 무효화할 수 있다.
// list 키에 조회 조건 전체를 넣어 조건마다 따로 캐시 → 이전 페이지·탭으로 돌아가면 즉시 표시.
export const textbookKeys = {
  all: ['textbooks'] as const,
  list: (query: CatalogQuery) => [...textbookKeys.all, 'list', query] as const,
  detail: (id: number | null) => [...textbookKeys.all, 'detail', id] as const,
}
