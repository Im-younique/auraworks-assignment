'use client'

import { QUANTITY_MAX, QUANTITY_MIN, clampQuantity } from '../lib/quantity'

type QuantityStepperProps = {
  value: number
  onChange: (value: number) => void
}

const stepButtonClass =
  'flex size-10 items-center justify-center text-xl text-ink-strong disabled:cursor-not-allowed disabled:text-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary'

// − [1] + : 버튼으로 1씩, 가운데 칸은 직접 입력도 가능
const QuantityStepper = ({ value, onChange }: QuantityStepperProps) => {
  return (
    <div className="inline-flex items-center rounded-md border border-line">
      <button
        type="button"
        className={stepButtonClass}
        onClick={() => onChange(value - 1)}
        disabled={value <= QUANTITY_MIN}
        aria-label="수량 줄이기"
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        aria-label="수량"
        min={QUANTITY_MIN}
        max={QUANTITY_MAX}
        value={value}
        onChange={(event) => onChange(clampQuantity(event.target.valueAsNumber))}
        className="h-10 w-12 [appearance:textfield] bg-surface text-center font-semibold focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button
        type="button"
        className={stepButtonClass}
        onClick={() => onChange(value + 1)}
        disabled={value >= QUANTITY_MAX}
        aria-label="수량 늘리기"
      >
        +
      </button>
    </div>
  )
}

export default QuantityStepper
