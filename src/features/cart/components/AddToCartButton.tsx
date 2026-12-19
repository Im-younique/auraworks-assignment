'use client'

import Link from 'next/link'
import { useState } from 'react'

import { useCart } from '../hooks/useCart'
import type { CartItemInput } from '../types'

type AddToCartButtonProps = {
  item: CartItemInput
  quantity: number
}

const AddToCartButton = ({ item, quantity }: AddToCartButtonProps) => {
  const { add } = useCart()
  const [hasAdded, setHasAdded] = useState(false)

  const handleClick = () => {
    add(item, quantity)
    setHasAdded(true)
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleClick}
        className="h-14 w-full rounded-md border border-primary text-lg font-bold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        장바구니 담기
      </button>
      {/* 담은 결과를 스크린 리더에도 알린다(output = status 역할). 버튼 아래에 띄워 레이아웃을 밀지 않는다 */}
      <output className="absolute top-full left-0 mt-2 block text-sm whitespace-nowrap">
        {hasAdded && (
          <>
            장바구니에 담았습니다.{' '}
            <Link href="/cart" className="font-semibold text-primary underline">
              장바구니 보기
            </Link>
          </>
        )}
      </output>
    </div>
  )
}

export default AddToCartButton
