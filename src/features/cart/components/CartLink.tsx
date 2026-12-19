'use client'

import Link from 'next/link'

import CountBadge from '@/shared/ui/CountBadge'
import { CartIcon } from '@/shared/ui/icons'

import { useCart } from '@/features/cart/hooks/useCart'

// 헤더의 장바구니 아이콘. 배지는 담긴 교재 종류 수(비어 있으면 없음 — 시안의 "1"과 다름).
const CartLink = () => {
  const { items } = useCart()

  return (
    <Link
      href="/cart"
      className="relative flex rounded-sm text-icon hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <CartIcon />
      <span className="sr-only">장바구니</span>
      <CountBadge count={items?.length ?? 0} label="담긴 교재" />
    </Link>
  )
}

export default CartLink
