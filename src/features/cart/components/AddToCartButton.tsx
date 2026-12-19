'use client'

import { showToast } from '@/shared/lib/toast'

import { useCart } from '@/features/cart/hooks/useCart'
import type { CartItemInput } from '@/features/cart/types'

type AddToCartButtonProps = {
  item: CartItemInput
  quantity: number
}

const AddToCartButton = ({ item, quantity }: AddToCartButtonProps) => {
  const { add } = useCart()

  const handleClick = () => {
    add(item, quantity)
    showToast({
      message: '장바구니에 담았습니다',
      action: { label: '장바구니 보기', href: '/cart' },
    })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="h-14 w-full rounded-md border border-primary text-lg font-bold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      장바구니 담기
    </button>
  )
}

export default AddToCartButton
