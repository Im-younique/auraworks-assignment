import type { Metadata } from 'next'

import CartView from '@/features/cart/components/CartView'

export const metadata: Metadata = {
  title: '장바구니 | 히든카이스 스토어',
}

const CartPage = () => <CartView />

export default CartPage
