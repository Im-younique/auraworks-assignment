// 장바구니에 담긴 교재. 담는 순간의 교재명·표지·판매가를 함께 저장한다
// (로그인·주문 서버가 없어 브라우저에만 저장 — 가격이 바뀌면 주문 단계에서 다시 확인하는 전제).
export type CartItem = {
  textbookId: number
  title: string
  coverImageUrl: string
  unitPrice: number
  quantity: number
}

export type CartItemInput = Omit<CartItem, 'quantity'>
