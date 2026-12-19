'use client'

import { useRef } from 'react'

import { getTotalPages } from '@/shared/lib/pagination'
import Pagination from '@/shared/ui/Pagination'

import { PAGE_SIZE } from '../api/textbooks'
import { useCatalogParams } from '../hooks/useCatalogParams'
import { useTextbooks } from '../hooks/useTextbooks'
import CatalogMessage from './CatalogMessage'
import SaleTypeTabs from './SaleTypeTabs'
import SearchForm from './SearchForm'
import TextbookCard from './TextbookCard'
import TextbookGrid from './TextbookGrid'
import TextbookGridSkeleton from './TextbookGridSkeleton'

// 스토어 목록: 필터(검색·판매 유형) + 카드 그리드 + 페이지네이션.
// 조건은 URL에, 데이터는 TanStack Query 캐시에 있다 — 이 컴포넌트는 둘을 이어 화면 상태만 고른다.
const TextbookCatalog = () => {
  const { query, setKeyword, setSaleType, setPage, reset } = useCatalogParams()
  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } = useTextbooks(query)
  const sectionRef = useRef<HTMLElement>(null)

  const totalPages = data ? getTotalPages(data.totalCount, PAGE_SIZE) : 0
  const hasFilter = Boolean(query.keyword || query.saleType)

  const handlePageChange = (page: number) => {
    setPage(page)
    sectionRef.current?.scrollIntoView({ block: 'start' })
  }

  const renderContent = () => {
    if (isPending) return <TextbookGridSkeleton />

    if (isError) {
      return (
        <CatalogMessage
          isAlert
          title="교재 목록을 불러오지 못했습니다"
          description="잠시 후 다시 시도해 주세요."
          actionLabel={isRefetching ? '불러오는 중…' : '다시 시도'}
          onAction={() => void refetch()}
        />
      )
    }

    if (data.items.length === 0) {
      if (data.isOutOfRange) {
        return (
          <CatalogMessage
            title="없는 페이지입니다"
            actionLabel="첫 페이지로"
            onAction={() => setPage(1)}
          />
        )
      }
      return (
        <CatalogMessage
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
              <TextbookCard textbook={textbook} isPriority={index < 4} />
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
        {data && !isPending ? `교재 ${data.totalCount}개, ${query.page}페이지` : ''}
      </p>

      <div className="mt-9">{renderContent()}</div>
    </section>
  )
}

export default TextbookCatalog
