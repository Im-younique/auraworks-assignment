'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { fetchTextbook, fetchTextbooks } from '../api/textbooks'
import type { CatalogQuery } from '../types'

// CSR 조회: 브라우저에서 Supabase로 직접 요청한다(서버 렌더링에서 미리 가져오지 않음).
// queryKey에 조회 조건 전체를 넣어 조건마다 따로 캐시 → 이전 페이지·탭으로 돌아가면 즉시 표시.
export const textbookKeys = {
  all: ['textbooks'] as const,
  list: (query: CatalogQuery) => [...textbookKeys.all, 'list', query] as const,
  detail: (id: number) => [...textbookKeys.all, 'detail', id] as const,
}

export const useTextbooks = (query: CatalogQuery) =>
  useQuery({
    queryKey: textbookKeys.list(query),
    queryFn: ({ signal }) => fetchTextbooks(query, signal),
    // 페이지·필터를 바꾸는 동안 이전 결과를 유지해 화면이 비었다 채워지는 깜빡임을 막는다.
    placeholderData: keepPreviousData,
  })

export const useTextbook = (id: number | null) =>
  useQuery({
    queryKey: textbookKeys.detail(id ?? 0),
    queryFn: ({ signal }) => fetchTextbook(id ?? 0, signal),
    // 주소의 id가 숫자가 아니면 요청하지 않는다(화면에서 바로 "찾을 수 없음")
    enabled: id !== null,
  })
