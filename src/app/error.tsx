'use client'

import StatusMessage from '@/shared/ui/StatusMessage'

// 렌더링 중 예상하지 못한 오류의 마지막 안전망. 조회 실패는 각 화면이 직접 처리한다.
// retry: 다시 가져와 다시 그린다(Next 16.3+ — reset은 다시 그리기만 함)
const ErrorPage = ({ retry }: { error: unknown; retry: () => void }) => {
  return (
    <div className="mx-auto max-w-content px-5 pt-10 md:px-10 xl:px-0">
      <StatusMessage
        isAlert
        title="화면을 표시하지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
        actionLabel="다시 시도"
        onAction={retry}
      />
    </div>
  )
}

export default ErrorPage
