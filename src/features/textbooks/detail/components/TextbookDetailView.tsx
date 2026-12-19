'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'

import { formatPrice } from '@/shared/lib/formatPrice'
import QuantityStepper from '@/shared/ui/QuantityStepper'

import { getPriceDisplay } from '@/features/textbooks/lib/price'
import { SALE_TYPE_LABEL, type TextbookDetail } from '@/features/textbooks/types'

// "장바구니 담기" 자리. 장바구니는 다른 기능(features/cart)이라 여기서 import하지 않고,
// 라우트(app)가 이 자리에 끼워 넣는다 — 기능끼리 서로 모르게 하는 조립 지점.
export type AddToCartSlot = (context: {
  textbook: TextbookDetail
  quantity: number
  unitPrice: number
}) => ReactNode

type TextbookDetailViewProps = {
  textbook: TextbookDetail
  renderAddToCart?: AddToCartSlot
}

const SHIPPING_GUIDE = [
  { label: '배송', text: '배송비와 배송 정보는 주문 단계에서 확인해 주세요.' },
  { label: '교환·반품', text: '신청 전 스토어의 교환·반품 정책을 확인해 주세요.' },
] as const

// 바로 구매는 공용 "준비 중" 화면(/order)으로 간다.
const TextbookDetailView = ({ textbook, renderAddToCart }: TextbookDetailViewProps) => {
  const { title, saleType, price, salePrice, coverImageUrl, subject, subtitle, description } =
    textbook
  const { hasDiscount, finalPrice, originalPrice, discountRate } = getPriceDisplay(price, salePrice)
  const [quantity, setQuantity] = useState(1)
  const saleTypeLabel = SALE_TYPE_LABEL[saleType]

  return (
    <article className="mx-auto max-w-content px-5 pt-10 md:px-10 xl:px-0">
      <nav aria-label="현재 위치">
        <ol className="flex items-center gap-2 text-muted">
          <li>
            <Link href="/" className="hover:text-ink-strong">
              스토어
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link href={`/?type=${saleType}`} className="hover:text-ink-strong">
              {saleTypeLabel}
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="font-semibold text-ink-strong">
            상품 상세
          </li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-18">
        <div className="relative aspect-detail-cover overflow-hidden rounded-md border border-line bg-white">
          {coverImageUrl ? (
            <Image
              src={coverImageUrl}
              alt={`${title} 표지`}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-contain p-6"
            />
          ) : null}
        </div>

        <div className="lg:pt-2.5">
          <p className="inline-block rounded-sm bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary">
            {saleTypeLabel}
          </p>
          <h1 className="mt-3 text-4xl font-bold break-keep">{title}</h1>
          {subtitle && <p className="mt-3 text-lg text-icon">{subtitle}</p>}

          <div className="mt-5">
            {hasDiscount && (
              <p className="text-subtle">
                <span className="sr-only">정가</span>
                <del>{formatPrice(originalPrice)}</del>
              </p>
            )}
            <p className="text-3xl font-bold">
              {hasDiscount && (
                <span className="mr-2 text-accent">
                  {discountRate}%<span className="sr-only"> 할인</span>
                </span>
              )}
              <span className="sr-only">판매가 </span>
              {formatPrice(finalPrice)}
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-[5.5rem_1fr] items-center gap-y-4 border-t border-line pt-6">
            <dt className="text-muted">배송비</dt>
            <dd>주문 단계에서 확인</dd>
            <dt className="text-muted">수량</dt>
            <dd>
              <QuantityStepper value={quantity} onChange={setQuantity} />
            </dd>
          </dl>

          <div className="mt-6 flex items-center justify-between rounded-md bg-surface px-6 py-4">
            <p className="font-semibold">총 상품 금액</p>
            <p aria-live="polite" className="text-3xl font-bold">
              {formatPrice(finalPrice * quantity)}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {renderAddToCart?.({ textbook, quantity, unitPrice: finalPrice })}
            <Link
              href="/order"
              className="flex h-14 items-center justify-center rounded-md bg-primary text-lg font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              바로 구매
            </Link>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="product-info-heading"
        className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-2 lg:gap-18"
      >
        <div>
          <h2 id="product-info-heading" className="text-2xl font-bold">
            상품 정보
          </h2>
          {description && <p className="mt-4 leading-relaxed text-icon">{description}</p>}
        </div>
        <dl className="grid grid-cols-[6.5rem_1fr] rounded-md bg-surface px-6 py-2 [&>*]:border-line [&>*]:py-3.5 [&>*:not(:nth-last-child(-n+2))]:border-b">
          <dt className="text-muted">상품명</dt>
          <dd>{title}</dd>
          <dt className="text-muted">과목</dt>
          <dd>{subject}</dd>
          <dt className="text-muted">판매 유형</dt>
          <dd>{saleTypeLabel}</dd>
        </dl>
      </section>

      <section
        aria-labelledby="shipping-heading"
        className="mt-9 grid gap-8 border-y border-line py-10 lg:grid-cols-2 lg:gap-18"
      >
        <h2 id="shipping-heading" className="text-2xl font-bold">
          배송·교환 안내
        </h2>
        <dl className="grid grid-cols-[5.5rem_1fr] gap-y-4">
          {SHIPPING_GUIDE.map(({ label, text }) => (
            <div key={label} className="contents">
              <dt className="font-bold">{label}</dt>
              <dd className="text-icon">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  )
}

export default TextbookDetailView
