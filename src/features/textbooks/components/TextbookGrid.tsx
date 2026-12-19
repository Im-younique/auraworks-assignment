import type { ReactNode } from 'react'

type TextbookGridProps = {
  children: ReactNode
  isBusy?: boolean
}

// 시안: 1280 폭에 250px 카드 4열(열 간격 ≈93), 행 간격 36. 좁은 화면은 3열·2열.
const TextbookGrid = ({ children, isBusy = false }: TextbookGridProps) => {
  return (
    <ul
      aria-busy={isBusy}
      className="grid grid-cols-2 gap-x-4 gap-y-9 transition-opacity aria-busy:opacity-60 md:grid-cols-3 md:gap-x-8 xl:grid-cols-4 xl:gap-x-catalog-x"
    >
      {children}
    </ul>
  )
}

export default TextbookGrid
