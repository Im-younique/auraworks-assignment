'use client'

import { useState } from 'react'

import { QUANTITY_MAX, QUANTITY_MIN, clampQuantity } from '@/shared/lib/quantity'

type QuantityStepperProps = {
  value: number
  onChange: (value: number) => void
  // 접근 가능한 이름. 한 화면에 여러 개(장바구니)면 "교재명 수량"처럼 구분한다.
  label?: string
}

const stepButtonClass =
  'flex size-10 items-center justify-center text-xl text-ink-strong disabled:cursor-not-allowed disabled:text-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary'

// 범위(1~99)는 이 컴포넌트가 지킨다 — onChange로는 항상 보정된 값만 나간다.
const QuantityStepper = ({ value, onChange, label = '수량' }: QuantityStepperProps) => {
  // 입력 중인 글자는 따로 둔다. 값에 바로 묶으면 지우는 순간 1로 되돌아가 "1 지우고 5" → 15가 된다.
  const [draft, setDraft] = useState(String(value))
  const [syncedValue, setSyncedValue] = useState(value)

  // 버튼 등으로 값이 바뀌면 입력칸도 맞춘다 — 렌더 중 상태 조정 패턴
  if (value !== syncedValue) {
    setSyncedValue(value)
    setDraft(String(value))
  }

  const handleInput = (text: string) => {
    setDraft(text)
    if (text !== '') onChange(clampQuantity(Number(text)))
  }

  return (
    <div className="inline-flex items-center rounded-md border border-line">
      <button
        type="button"
        className={stepButtonClass}
        onClick={() => onChange(clampQuantity(value - 1))}
        disabled={value <= QUANTITY_MIN}
        aria-label={`${label} 줄이기`}
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        aria-label={label}
        min={QUANTITY_MIN}
        max={QUANTITY_MAX}
        value={draft}
        onChange={(event) => handleInput(event.target.value)}
        // 빈칸·범위 밖 글자는 칸을 벗어날 때 실제 값으로 되돌린다
        onBlur={() => setDraft(String(value))}
        className="h-10 w-12 [appearance:textfield] bg-surface text-center font-semibold focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button
        type="button"
        className={stepButtonClass}
        onClick={() => onChange(clampQuantity(value + 1))}
        disabled={value >= QUANTITY_MAX}
        aria-label={`${label} 늘리기`}
      >
        +
      </button>
    </div>
  )
}

export default QuantityStepper
