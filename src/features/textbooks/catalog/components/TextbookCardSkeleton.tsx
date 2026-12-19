// 로딩 중 카드 자리. 실제 카드와 같은 크기라 데이터가 들어와도 레이아웃이 밀리지 않는다.
const TextbookCardSkeleton = () => {
  return (
    <div aria-hidden="true" className="flex flex-col motion-safe:animate-pulse">
      <div className="aspect-cover rounded-md bg-line" />
      <div className="mt-2 h-4 w-10 rounded-sm bg-line" />
      <div className="mt-2 h-4 w-3/4 rounded-sm bg-line" />
      <div className="mt-3 h-5 w-1/2 rounded-sm bg-line" />
    </div>
  )
}

export default TextbookCardSkeleton
