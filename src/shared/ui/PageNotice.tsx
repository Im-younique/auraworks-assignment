import Link from 'next/link'

type PageNoticeProps = {
  title: string
  description: string
  linkLabel: string
}

// 페이지 전체를 대신하는 안내(준비 중·404). 홈으로 돌아가는 링크를 둔다.
const PageNotice = ({ title, description, linkLabel }: PageNoticeProps) => {
  return (
    <div className="mx-auto max-w-content px-5 pt-10 md:px-10 xl:px-0">
      <div className="flex flex-col items-center rounded-md border border-line px-6 py-20 text-center">
        <h1 className="text-lg font-semibold text-ink-strong">{title}</h1>
        <p className="mt-2 text-muted">{description}</p>
        <Link
          href="/"
          className="mt-6 flex h-10 items-center rounded-md border border-primary px-5 text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {linkLabel}
        </Link>
      </div>
    </div>
  )
}

export default PageNotice
