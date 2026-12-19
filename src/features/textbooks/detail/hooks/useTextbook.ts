import { skipToken, useQuery } from '@tanstack/react-query'

import { fetchTextbook } from '@/features/textbooks/api/textbooks'
import { textbookKeys } from '@/features/textbooks/queryKeys'

export const useTextbook = (id: number | null) =>
  useQuery({
    queryKey: textbookKeys.detail(id),
    // 주소의 id가 숫자가 아니면 요청하지 않는다(화면에서 바로 "찾을 수 없음")
    queryFn: id === null ? skipToken : ({ signal }) => fetchTextbook(id, signal),
  })
