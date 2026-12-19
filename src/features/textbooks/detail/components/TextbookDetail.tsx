'use client'

import { useParams, useRouter } from 'next/navigation'
import type { ReactNode } from 'react'

import StatusMessage from '@/shared/ui/StatusMessage'

import { useTextbook } from '../hooks/useTextbook'
import { parseTextbookId } from '../lib/textbookId'
import TextbookDetailView from './TextbookDetailView'

const DetailShell = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto max-w-content px-5 pt-10 md:px-10 xl:px-0">{children}</div>
)

const TextbookDetail = () => {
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

  if (isError) {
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

  if (isPending) {
    return (
      <DetailShell>
        <div
          aria-busy="true"
          className="grid gap-10 motion-safe:animate-pulse lg:grid-cols-2 lg:gap-18"
        >
          <div className="aspect-detail-cover rounded-md bg-line" />
          <div className="space-y-4 pt-2">
            <div className="h-6 w-12 rounded-sm bg-line" />
            <div className="h-10 w-3/4 rounded-sm bg-line" />
            <div className="h-6 w-1/2 rounded-sm bg-line" />
            <div className="h-9 w-1/3 rounded-sm bg-line" />
          </div>
        </div>
      </DetailShell>
    )
  }

  return <TextbookDetailView textbook={data} />
}

export default TextbookDetail
