import { PAGE_SIZE } from '../api/textbooks'
import TextbookCardSkeleton from './TextbookCardSkeleton'
import TextbookGrid from './TextbookGrid'

// 첫 조회 중(그리고 서버가 보낸 첫 HTML)에서 보여 줄 카드 12개 자리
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
