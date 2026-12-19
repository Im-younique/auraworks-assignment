import TextbookGridSkeleton from './TextbookGridSkeleton'

// TextbookCatalog가 URL 쿼리를 읽기 전(첫 HTML·하이드레이션 전)에 보이는 자리.
// 필터 바와 그리드 높이를 같게 잡아 실제 목록이 들어와도 화면이 밀리지 않는다.
const TextbookCatalogFallback = () => {
  return (
    <div aria-hidden="true" className="mx-auto max-w-content px-5 pt-13 md:px-10 xl:px-0">
      <div className="flex justify-end">
        <div className="h-10.5 w-full rounded-md border border-line-input md:w-search" />
      </div>
      <div className="mt-9">
        <TextbookGridSkeleton />
      </div>
    </div>
  )
}

export default TextbookCatalogFallback
