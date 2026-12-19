import Link from 'next/link'

const NotFound = () => {
  return (
    <div className="mx-auto max-w-content px-5 pt-10 md:px-10 xl:px-0">
      <div className="flex flex-col items-center rounded-md border border-line px-6 py-20 text-center">
        <h1 className="text-lg font-semibold text-ink-strong">페이지를 찾을 수 없습니다</h1>
        <p className="mt-2 text-muted">주소가 바뀌었거나 없는 페이지입니다.</p>
        <Link
          href="/"
          className="mt-6 flex h-10 items-center rounded-md border border-primary px-5 text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          스토어로 돌아가기
        </Link>
      </div>
    </div>
  )
}

export default NotFound
