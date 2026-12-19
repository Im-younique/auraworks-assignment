'use client'

import { useEffect, useRef } from 'react'

import { getTotalPages } from '@/shared/lib/pagination'
import Pagination from '@/shared/ui/Pagination'
import StatusMessage from '@/shared/ui/StatusMessage'

import { PAGE_SIZE } from '@/features/textbooks/constants'
import { useCatalogParams } from '@/features/textbooks/catalog/hooks/useCatalogParams'
import { useTextbooks } from '@/features/textbooks/catalog/hooks/useTextbooks'
import SaleTypeTabs from './SaleTypeTabs'
import SearchForm from './SearchForm'
import TextbookCard from './TextbookCard'
import TextbookGrid from './TextbookGrid'
import TextbookGridSkeleton from './TextbookGridSkeleton'

// 조건은 URL에, 데이터는 TanStack Query 캐시에 있다 — 이 컴포넌트는 둘을 이어 화면 상태만 고른다.
const TextbookCatalog = () => {
  const { query, setKeyword, setSaleType, setPage, resetPage, reset } = useCatalogParams()
  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } = useTextbooks(query)
  const sectionRef = useRef<HTMLElement>(null)

  const isOutOfRange = data?.isOutOfRange ?? false

  // 마지막 페이지보다 뒤(URL을 직접 고친 경우 등)는 416 응답이 오고 supabase-js가 전체 개수를 넘겨주지 않아
  // "없는 페이지"인지 "결과 없음"인지 알 수 없다 → 1페이지로 바꿔 다시 조회한다.
  // 이동 후 새 조회를 기다리는 동안(이전 결과를 placeholder로 보여 주는 동안)에는 다시 이동하지 않는다.
  const shouldResetPage = isOutOfRange && !isPlaceholderData
  useEffect(() => {
    if (shouldResetPage) resetPage()
  }, [shouldResetPage, resetPage])

  const totalPages = data ? getTotalPages(data.totalCount, PAGE_SIZE) : 0
  const hasFilter = Boolean(query.keyword || query.saleType)

  const handlePageChange = (page: number) => {
    setPage(page)
    sectionRef.current?.scrollIntoView({ block: 'start' })
  }

  const renderContent = () => {
    if (isPending) return <TextbookGridSkeleton />

    // 보여 줄 데이터가 없을 때만 오류 화면. 백그라운드 재조회가 실패해도 보던 목록은 그대로 둔다.
    if (isError && !data) {
      return (
        <StatusMessage
          isAlert
          title="교재 목록을 불러오지 못했습니다"
          description="잠시 후 다시 시도해 주세요."
          actionLabel={isRefetching ? '불러오는 중…' : '다시 시도'}
          onAction={() => void refetch()}
        />
      )
    }

    if (isOutOfRange) return <TextbookGridSkeleton />

    if (data.items.length === 0) {
      return (
        <StatusMessage
          title={
            query.keyword
              ? `‘${query.keyword}’에 해당하는 교재가 없습니다`
              : '등록된 교재가 없습니다'
          }
          description={hasFilter ? '검색어나 판매 유형을 바꿔 보세요.' : undefined}
          actionLabel={hasFilter ? '전체 교재 보기' : undefined}
          onAction={hasFilter ? reset : undefined}
        />
      )
    }

    return (
      <>
        <TextbookGrid isBusy={isPlaceholderData}>
          {data.items.map((textbook, index) => (
            <li key={textbook.id}>
              <TextbookCard textbook={textbook} isAboveFold={index < 4} />
            </li>
          ))}
        </TextbookGrid>
        <div className="mt-10.5">
          <Pagination page={query.page} totalPages={totalPages} onChange={handlePageChange} />
        </div>
      </>
    )
  }

  return (
    <section
      id="catalog"
      ref={sectionRef}
      aria-labelledby="catalog-heading"
      className="mx-auto max-w-content scroll-mt-6 px-5 pt-13 md:px-10 xl:px-0"
    >
      <h2 id="catalog-heading" className="sr-only">
        교재 목록
      </h2>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-end md:gap-4.5">
        <SearchForm keyword={query.keyword} onSearch={setKeyword} />
        <SaleTypeTabs value={query.saleType} onChange={setSaleType} />
      </div>

      {/* 결과 개수를 스크린 리더에 알린다(화면에는 시안대로 표시하지 않음) */}
      <p aria-live="polite" className="sr-only">
        {data && !isPending && !isOutOfRange
          ? `교재 ${data.totalCount}개, ${query.page}페이지`
          : ''}
      </p>

      <div className="mt-9">{renderContent()}</div>
    </section>
  )
}

export default TextbookCatalog
