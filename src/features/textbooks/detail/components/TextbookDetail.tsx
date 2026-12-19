'use client'

import { useParams, useRouter } from 'next/navigation'
import type { ReactNode } from 'react'

import StatusMessage from '@/shared/ui/StatusMessage'

import { useTextbook } from '@/features/textbooks/detail/hooks/useTextbook'
import { parseTextbookId } from '@/features/textbooks/detail/lib/textbookId'
import TextbookDetailSkeleton from './TextbookDetailSkeleton'
import TextbookDetailView, { type AddToCartSlot } from './TextbookDetailView'

const DetailShell = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto max-w-content px-5 pt-10 md:px-10 xl:px-0">{children}</div>
)

type TextbookDetailProps = {
  renderAddToCart?: AddToCartSlot
}

const TextbookDetail = ({ renderAddToCart }: TextbookDetailProps) => {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const id = parseTextbookId(params.id)
  const { data, isPending, isError, refetch } = useTextbook(id)

  if (id === null || data === null) {
    return (
      <DetailShell>
        <StatusMessage
          title="교재를 찾을 수 없습니다"
          description="주소가 바뀌었거나 판매가 끝난 교재입니다."
          actionLabel="스토어로 돌아가기"
          onAction={() => router.push('/')}
        />
      </DetailShell>
    )
  }

  // 보여 줄 데이터가 없을 때만 오류 화면(백그라운드 재조회 실패는 무시)
  if (isError && data === undefined) {
    return (
      <DetailShell>
        <StatusMessage
          isAlert
          title="교재 정보를 불러오지 못했습니다"
          description="잠시 후 다시 시도해 주세요."
          actionLabel="다시 시도"
          onAction={() => void refetch()}
        />
      </DetailShell>
    )
  }

  if (isPending) return <TextbookDetailSkeleton />

  return <TextbookDetailView textbook={data} renderAddToCart={renderAddToCart} />
}

export default TextbookDetail
