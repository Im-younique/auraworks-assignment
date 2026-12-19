import { PAGE_SIZE } from '@/features/textbooks/constants'
import TextbookCardSkeleton from './TextbookCardSkeleton'
import TextbookGrid from './TextbookGrid'

const TextbookGridSkeleton = () => {
  return (
    <TextbookGrid isBusy>
      {Array.from({ length: PAGE_SIZE }, (_, index) => (
        // oxlint-disable-next-line react/no-array-index-key -- 데이터 없는 고정 자리표시자
        <li key={index}>
          <TextbookCardSkeleton />
        </li>
      ))}
    </TextbookGrid>
  )
}

export default TextbookGridSkeleton
