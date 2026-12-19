import { Suspense } from 'react'

import HeroBanner from '@/features/banner/components/HeroBanner'
import TextbookCatalog from '@/features/textbooks/catalog/components/TextbookCatalog'
import TextbookCatalogFallback from '@/features/textbooks/catalog/components/TextbookCatalogFallback'

// 교재 목록은 URL 쿼리를 읽는 클라이언트 컴포넌트라 Suspense 경계 안에 둔다 —
// 경계 밖(헤더·히어로)은 빌드 때 미리 렌더링된다.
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
