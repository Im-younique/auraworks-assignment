import { getPageNumbers } from '@/shared/lib/pagination'
import { ChevronLeftIcon, ChevronRightIcon } from '@/shared/ui/icons'

type PaginationProps = {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

const buttonClass =
  'flex size-10 items-center justify-center rounded-md border border-primary text-primary transition-colors hover:bg-primary/10 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-transparent aria-[current=page]:bg-primary aria-[current=page]:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

const Pagination = ({ page, totalPages, onChange }: PaginationProps) => {
  if (totalPages <= 1) return null

  // 처음·끝에서 이전·다음은 disabled 대신 aria-disabled — disabled가 되면 키보드 포커스가 body로 빠진다
  const isFirst = page <= 1
  const isLast = page >= totalPages

  return (
    <nav aria-label="페이지 이동">
      <ul className="flex items-center justify-center gap-2">
        <li>
          <button
            type="button"
            className={buttonClass}
            onClick={() => !isFirst && onChange(page - 1)}
            aria-disabled={isFirst}
            aria-label="이전 페이지"
          >
            <ChevronLeftIcon />
          </button>
        </li>
        {getPageNumbers(page, totalPages).map((number) => (
          <li key={number}>
            <button
              type="button"
              className={buttonClass}
              onClick={() => onChange(number)}
              aria-current={number === page ? 'page' : undefined}
            >
              {number}
              <span className="sr-only">페이지</span>
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className={buttonClass}
            onClick={() => !isLast && onChange(page + 1)}
            aria-disabled={isLast}
            aria-label="다음 페이지"
          >
            <ChevronRightIcon />
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Pagination
