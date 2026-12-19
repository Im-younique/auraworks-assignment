'use client'

import { useQuery } from '@tanstack/react-query'

import { fetchTextbook } from '../../api/textbooks'
import { textbookKeys } from '../../queryKeys'

export const useTextbook = (id: number | null) =>
  useQuery({
    queryKey: textbookKeys.detail(id ?? 0),
    queryFn: ({ signal }) => fetchTextbook(id ?? 0, signal),
    // 주소의 id가 숫자가 아니면 요청하지 않는다(화면에서 바로 "찾을 수 없음")
    enabled: id !== null,
  })
