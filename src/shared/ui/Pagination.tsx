import { getPageNumbers } from '@/shared/lib/pagination'
import { ChevronLeftIcon, ChevronRightIcon } from '@/shared/ui/icons'

type PaginationProps = {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

const buttonClass =
  'flex size-10 items-center justify-center rounded-md border border-primary text-primary transition-colors hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent aria-[current=page]:bg-primary aria-[current=page]:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

// 페이지가 1개 이하면 그리지 않는다.
const Pagination = ({ page, totalPages, onChange }: PaginationProps) => {
  if (totalPages <= 1) return null

  return (
    <nav aria-label="페이지 이동">
      <ul className="flex items-center justify-center gap-2">
        <li>
          <button
            type="button"
            className={buttonClass}
            onClick={() => onChange(page - 1)}
            disabled={page <= 1}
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
            onClick={() => onChange(page + 1)}
            disabled={page >= totalPages}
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
