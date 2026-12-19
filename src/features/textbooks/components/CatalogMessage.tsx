type CatalogMessageProps = {
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  isAlert?: boolean
}

// 목록 대신 보여주는 안내(결과 없음·오류). 시안에 없는 상태라 직접 정의.
const CatalogMessage = ({
  title,
  description,
  actionLabel,
  onAction,
  isAlert = false,
}: CatalogMessageProps) => {
  return (
    <div
      role={isAlert ? 'alert' : 'status'}
      className="flex flex-col items-center rounded-md border border-line px-6 py-20 text-center"
    >
      <p className="text-lg font-semibold text-ink-strong">{title}</p>
      {description && <p className="mt-2 text-muted">{description}</p>}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 h-10 rounded-md border border-primary px-5 text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default CatalogMessage
