import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { fetchTextbooks } from '@/features/textbooks/api/textbooks'
import { textbookKeys } from '@/features/textbooks/queryKeys'
import type { CatalogQuery } from '@/features/textbooks/types'

export const useTextbooks = (query: CatalogQuery) =>
  useQuery({
    queryKey: textbookKeys.list(query),
    queryFn: ({ signal }) => fetchTextbooks(query, signal),
    // 페이지·필터를 바꾸는 동안 이전 결과를 유지해 화면이 비었다 채워지는 깜빡임을 막는다.
    placeholderData: keepPreviousData,
  })
