import Image from 'next/image'
import Link from 'next/link'

import { formatPrice } from '@/shared/lib/formatPrice'

import { getPriceDisplay } from '@/features/textbooks/lib/price'
import { SALE_TYPE_LABEL, type Textbook } from '@/features/textbooks/types'

type TextbookCardProps = {
  textbook: Textbook
  // 첫 줄 카드: 화면에 바로 보이므로 지연 로딩하지 않고 먼저 받는다
  isAboveFold?: boolean
}

const TextbookCard = ({ textbook, isAboveFold = false }: TextbookCardProps) => {
  const { id, title, saleType, price, salePrice, coverImageUrl } = textbook
  const { hasDiscount, finalPrice, originalPrice, discountRate } = getPriceDisplay(price, salePrice)

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-cover overflow-hidden rounded-md border border-line bg-white">
        {coverImageUrl ? (
          <Image
            src={coverImageUrl}
            alt=""
            fill
            sizes="(min-width: 1280px) 250px, (min-width: 768px) 33vw, 50vw"
            // 목록은 브라우저에서 그려져(CSR) 첫 HTML에 미리 로드(preload)를 넣을 수 없다 — 대신 eager + 높은 우선순위
            loading={isAboveFold ? 'eager' : 'lazy'}
            fetchPriority={isAboveFold ? 'high' : 'auto'}
            className="object-contain p-1.5"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-sm text-muted">
            이미지 준비 중
          </span>
        )}
      </div>

      <p className="mt-1.5 leading-6 text-muted">{SALE_TYPE_LABEL[saleType]}</p>
      <h3 className="mt-0.5 leading-6 font-medium break-keep">
        {/* 링크 영역을 카드 크기로 넓혀(after:inset-0) 카드 전체를 누를 수 있게 */}
        <Link
          href={`/textbooks/${id}`}
          className="group-hover:underline after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-primary"
        >
          {title}
        </Link>
      </h3>

      <div className="mt-2">
        {hasDiscount ? (
          <>
            <p className="text-sm leading-5 text-subtle">
              <span className="sr-only">정가</span>
              <del>{formatPrice(originalPrice)}</del>
            </p>
            <p className="mt-1 leading-6 font-bold">
              <span className="text-accent">
                {discountRate}%<span className="sr-only"> 할인</span>
              </span>
              <span className="ml-2">
                <span className="sr-only">판매가</span>
                {formatPrice(finalPrice)}
              </span>
            </p>
          </>
        ) : (
          <p className="leading-6 font-bold">
            <span className="sr-only">판매가</span>
            {formatPrice(finalPrice)}
          </p>
        )}
      </div>
    </article>
  )
}

export default TextbookCard
