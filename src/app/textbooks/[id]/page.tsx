import type { Metadata } from 'next'
import { Suspense } from 'react'

import TextbookDetail from '@/features/textbooks/components/TextbookDetail'

export const metadata: Metadata = {
  title: '교재 상세 | 히든카이스 스토어',
}

// 상세도 CSR: 주소의 id는 클라이언트에서 읽고 조회한다.
// generateStaticParams가 없으면 id는 요청 때만 알 수 있어 Suspense 안에서 읽어야 한다(Next 16).
const TextbookDetailPage = () => {
  return (
    <Suspense>
      <TextbookDetail />
    </Suspense>
  )
}

export default TextbookDetailPage
