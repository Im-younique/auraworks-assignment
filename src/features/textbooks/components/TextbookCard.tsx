import Image from 'next/image'
import Link from 'next/link'

import { formatPrice, getPriceDisplay } from '../lib/price'
import { SALE_TYPE_LABEL, type Textbook } from '../types'

type TextbookCardProps = {
  textbook: Textbook
  isPriority?: boolean
}

const TextbookCard = ({ textbook, isPriority = false }: TextbookCardProps) => {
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
            priority={isPriority}
            className="object-contain p-1.5"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-sm text-muted">
            이미지 준비 중
          </span>
        )}
      </div>

      {/* 스크린 리더는 "단품, 교재명, 가격" 순서로 읽는다 */}
      <p className="mt-1.5 leading-6 text-muted">{SALE_TYPE_LABEL[saleType]}</p>
      <h3 className="mt-0.5 leading-6 font-medium">
        {/* 카드 전체를 누를 수 있게 링크 영역을 카드 크기로 넓힌다(after:inset-0). 링크 이름은 교재명 */}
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
