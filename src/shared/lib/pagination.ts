// 현재 페이지를 가운데 두고 최대 windowSize개의 페이지 번호를 만든다.
// 예) current 5, total 10, windowSize 5 → [3, 4, 5, 6, 7]
export const getPageNumbers = (current: number, total: number, windowSize = 5): number[] => {
  if (total <= 0) return []
  const size = Math.min(windowSize, total)
  const half = Math.floor(size / 2)
  const start = Math.min(Math.max(current - half, 1), total - size + 1)
  return Array.from({ length: size }, (_, index) => start + index)
}

export const getTotalPages = (totalCount: number, pageSize: number) =>
  Math.max(Math.ceil(totalCount / pageSize), 0)
