import { SALE_TYPE_LABEL, type SaleType } from '../types'

type SaleTypeTabsProps = {
  value: SaleType | null
  onChange: (saleType: SaleType | null) => void
}

// 시안 순서: 전체 | 패스 | 단품
const OPTIONS: { value: SaleType | null; label: string }[] = [
  { value: null, label: '전체' },
  { value: 'pass', label: SALE_TYPE_LABEL.pass },
  { value: 'single', label: SALE_TYPE_LABEL.single },
]

// 목록을 거르는 토글 버튼 묶음(aria-pressed). 탭 패널을 바꾸는 UI가 아니라서 role="tab"은 쓰지 않고,
// fieldset+legend로 "판매 유형" 묶음임을 알린다.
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
