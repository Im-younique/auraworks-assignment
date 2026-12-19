'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'

import { formatPrice } from '@/shared/lib/formatPrice'
import { showToast } from '@/shared/lib/toast'
import QuantityStepper from '@/shared/ui/QuantityStepper'

import { useCart } from '@/features/cart/hooks/useCart'
import { getCartTotal } from '@/features/cart/lib/cartItems'

const linkButtonClass =
  'flex h-12 items-center justify-center rounded-md text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

const CartView = () => {
  const { items, setQuantity, remove } = useCart()
  const headingRef = useRef<HTMLHeadingElement>(null)

  // 누른 삭제 버튼이 행과 함께 사라지므로 포커스를 제목으로 옮기고, 무엇을 뺐는지 알린다
  const handleRemove = (textbookId: number, title: string) => {
    remove(textbookId)
    headingRef.current?.focus()
    showToast({ message: `${title}을(를) 장바구니에서 뺐습니다` })
  }

  return (
    <div className="mx-auto max-w-content px-5 pt-10 md:px-10 xl:px-0">
      <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold outline-none">
        장바구니
      </h1>

      {items === null ? (
        // 브라우저 저장소를 읽기 전(서버가 보낸 첫 HTML) — 비어 있다고 잘못 보여 주지 않는다
        <div aria-busy="true" className="mt-8 h-48 rounded-md bg-line motion-safe:animate-pulse" />
      ) : items.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-md border border-line px-6 py-20 text-center">
          <p className="text-lg font-semibold text-ink-strong">장바구니가 비어 있습니다</p>
          <Link
            href="/"
            className={`${linkButtonClass} mt-6 border border-primary px-5 text-primary hover:bg-primary/10`}
          >
            교재 보러 가기
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
          <ul className="divide-y divide-line border-y border-line">
            {items.map(({ textbookId, title, coverImageUrl, unitPrice, quantity }) => (
              <li key={textbookId} className="flex gap-4 py-5">
                <div className="relative aspect-cover w-20 shrink-0 overflow-hidden rounded-md border border-line bg-white">
                  {coverImageUrl ? (
                    <Image
                      src={coverImageUrl}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-contain p-1"
                    />
                  ) : null}
                </div>
                {/* 좁은 화면: [교재명 | 삭제] / [수량 | 금액] 두 줄, 넓은 화면: 한 줄. DOM 순서(=키보드 순서)는 같다 */}
                <div className="grid min-w-0 flex-1 grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 sm:grid-cols-[1fr_auto_6rem_auto]">
                  <div className="col-start-1 row-start-1 min-w-0">
                    <Link
                      href={`/textbooks/${textbookId}`}
                      className="font-medium break-keep hover:underline"
                    >
                      {title}
                    </Link>
                    <p className="mt-1 text-sm text-muted">{formatPrice(unitPrice)}</p>
                  </div>
                  <div className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
                    <QuantityStepper
                      label={`${title} 수량`}
                      value={quantity}
                      onChange={(next) => setQuantity(textbookId, next)}
                    />
                  </div>
                  <p className="col-start-2 row-start-2 text-right font-bold sm:col-start-3 sm:row-start-1">
                    {formatPrice(unitPrice * quantity)}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleRemove(textbookId, title)}
                    aria-label={`${title} 삭제`}
                    className="col-start-2 row-start-1 self-start justify-self-end rounded-sm text-sm whitespace-nowrap text-muted underline hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-primary sm:col-start-4 sm:self-center"
                  >
                    삭제
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <aside aria-labelledby="cart-summary-heading" className="h-fit rounded-md bg-surface p-6">
            <h2 id="cart-summary-heading" className="text-lg font-bold">
              결제 예정 금액
            </h2>
            <dl className="mt-4 grid grid-cols-[1fr_auto] gap-y-3 text-sm">
              <dt className="text-muted">상품 금액</dt>
              <dd data-testid="cart-total" className="text-right">
                {formatPrice(getCartTotal(items))}
              </dd>
              <dt className="text-muted">배송비</dt>
              <dd className="text-right">주문 단계에서 확인</dd>
            </dl>
            <Link
              href="/order"
              className={`${linkButtonClass} mt-6 bg-primary text-white hover:bg-primary/90`}
            >
              주문하기
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}

export default CartView
