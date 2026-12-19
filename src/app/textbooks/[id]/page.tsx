import type { Metadata } from 'next'
import { Suspense } from 'react'

import TextbookDetailSkeleton from '@/features/textbooks/detail/components/TextbookDetailSkeleton'

import TextbookDetailWithCart from './TextbookDetailWithCart'

export const metadata: Metadata = {
  title: '교재 상세 | 히든카이스 스토어',
}

// generateStaticParams가 없으면 id는 요청 때만 알 수 있어 Suspense 안에서 읽어야 한다(Next 16).
const TextbookDetailPage = () => {
  return (
    <Suspense fallback={<TextbookDetailSkeleton />}>
      <TextbookDetailWithCart />
    </Suspense>
  )
}

export default TextbookDetailPage
