'use client'

import AddToCartButton from '@/features/cart/components/AddToCartButton'
import TextbookDetail from '@/features/textbooks/detail/components/TextbookDetail'

// 교재 상세(textbooks)와 장바구니(cart)는 서로 모르는 기능이다. 두 기능을 잇는 일은 라우트가 한다:
// 상세가 비워 둔 "장바구니 담기" 자리에 장바구니 버튼을 넣는다.
// (함수를 넘겨야 해서 서버 컴포넌트인 page.tsx가 아니라 이 클라이언트 컴포넌트에서 조립)
const TextbookDetailWithCart = () => {
  return (
    <TextbookDetail
      renderAddToCart={({ textbook, quantity, unitPrice }) => (
        <AddToCartButton
          item={{
            textbookId: textbook.id,
            title: textbook.title,
            coverImageUrl: textbook.coverImageUrl,
            unitPrice,
          }}
          quantity={quantity}
        />
      )}
    />
  )
}

export default TextbookDetailWithCart
