import { Suspense } from 'react'

import HeroBanner from '@/features/banner/components/HeroBanner'
import TextbookCatalog from '@/features/textbooks/components/TextbookCatalog'
import TextbookCatalogFallback from '@/features/textbooks/components/TextbookCatalogFallback'

// 라우트는 조립만 한다. 교재 목록은 클라이언트 컴포넌트에서 조회(CSR) —
// URL 쿼리를 읽으므로 Suspense 경계 안에 둔다(정적 부분인 헤더·히어로는 미리 렌더링).
const HomePage = () => {
  return (
    <>
      <h1 className="sr-only">히든카이스 스토어</h1>
      <HeroBanner />
      <Suspense fallback={<TextbookCatalogFallback />}>
        <TextbookCatalog />
      </Suspense>
    </>
  )
}

export default HomePage
