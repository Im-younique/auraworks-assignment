// 상세를 불러오는 동안의 자리. 주소의 id를 읽기 전(Suspense fallback, 첫 HTML)과 조회 중에
// 같은 자리를 보여 줘야 본문이 들어올 때 아래 내용(푸터)이 밀리지 않는다.
const TextbookDetailSkeleton = () => {
  return (
    <div className="mx-auto max-w-content px-5 pt-10 md:px-10 xl:px-0">
      <div
        aria-busy="true"
        className="grid gap-10 motion-safe:animate-pulse lg:grid-cols-2 lg:gap-18"
      >
        <div className="aspect-detail-cover rounded-md bg-line" />
        <div className="space-y-4 pt-2">
          <div className="h-6 w-12 rounded-sm bg-line" />
          <div className="h-10 w-3/4 rounded-sm bg-line" />
          <div className="h-6 w-1/2 rounded-sm bg-line" />
          <div className="h-9 w-1/3 rounded-sm bg-line" />
        </div>
      </div>
    </div>
  )
}

export default TextbookDetailSkeleton
