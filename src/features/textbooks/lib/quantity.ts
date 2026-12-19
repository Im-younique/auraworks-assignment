export const QUANTITY_MIN = 1
export const QUANTITY_MAX = 99

// 수량은 1~99 정수. 직접 입력한 값도 이 범위로 맞춘다(숫자가 아니면 최솟값).
export const clampQuantity = (value: number) => {
  if (!Number.isFinite(value)) return QUANTITY_MIN
  return Math.min(Math.max(Math.trunc(value), QUANTITY_MIN), QUANTITY_MAX)
}
