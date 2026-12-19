import { SALE_TYPE_LABEL, type SaleType } from '@/features/textbooks/types'

type SaleTypeTabsProps = {
  value: SaleType | null
  onChange: (saleType: SaleType | null) => void
}

const OPTIONS: { value: SaleType | null; label: string }[] = [
  { value: null, label: '전체' },
  { value: 'pass', label: SALE_TYPE_LABEL.pass },
  { value: 'single', label: SALE_TYPE_LABEL.single },
]

// 탭 패널을 바꾸는 UI가 아니라 목록을 거르는 토글이라 role="tab" 대신 aria-pressed + fieldset.
const SaleTypeTabs = ({ value, onChange }: SaleTypeTabsProps) => {
  return (
    <fieldset className="flex shrink-0 items-center gap-3.5">
      <legend className="sr-only">판매 유형</legend>
      {OPTIONS.map((option, index) => (
        <div key={option.label} className="flex items-center gap-3.5">
          {index > 0 && <span aria-hidden="true" className="h-3.5 w-0.5 bg-muted/60" />}
          <button
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className="rounded-sm text-muted hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:font-semibold aria-pressed:text-ink-strong"
          >
            {option.label}
          </button>
        </div>
      ))}
    </fieldset>
  )
}

export default SaleTypeTabs
