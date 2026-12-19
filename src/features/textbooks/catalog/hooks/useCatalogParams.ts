import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import { parseCatalogParams, toCatalogSearch } from '@/features/textbooks/catalog/lib/catalogParams'
import type { CatalogQuery } from '@/features/textbooks/types'

// 목록 조회 조건을 URL 쿼리에 둔다 → 새로고침·뒤로가기·링크 공유 시 같은 화면.
// useSearchParams를 쓰므로 이 훅을 쓰는 컴포넌트는 <Suspense> 안에 있어야 한다(Next.js 규칙).
export const useCatalogParams = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const query = parseCatalogParams(searchParams)

  const navigate = (next: CatalogQuery, { replace = false } = {}) => {
    const href = `${pathname}${toCatalogSearch(next)}`
    // scroll: false — 필터를 바꿀 때 페이지 맨 위(히어로)로 튀지 않게
    if (replace) router.replace(href, { scroll: false })
    else router.push(href, { scroll: false })
  }

  return {
    query,
    // 검색어·유형이 바뀌면 결과 개수가 달라지므로 1페이지로
    setKeyword: (keyword: string) => navigate({ ...query, keyword: keyword.trim(), page: 1 }),
    setSaleType: (saleType: CatalogQuery['saleType']) => navigate({ ...query, saleType, page: 1 }),
    setPage: (page: number) => navigate({ ...query, page }),
    // 잘못된 주소를 고칠 때는 방문 기록을 덮어써 뒤로가기로 다시 오지 않게
    resetPage: () => navigate({ ...query, page: 1 }, { replace: true }),
    reset: () => navigate({ keyword: '', saleType: null, page: 1 }),
  }
}
