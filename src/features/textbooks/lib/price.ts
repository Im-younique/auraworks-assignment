// 가격 표시 규칙 — 정가·판매가를 저장하고 할인율은 계산한다(docs/DECISIONS.md "가격").

export const formatPrice = (won: number) => `${won.toLocaleString('ko-KR')}원`

// 할인율(%)은 소수 첫째 자리에서 반올림한 정수. 할인이 없거나 판매가가 정가 이상이면 0.
// 예) 76,000 → 64,800 = 14.7% → 15
export const getDiscountRate = (price: number, salePrice: number | null) => {
  if (salePrice === null || price <= 0 || salePrice >= price) return 0
  // 곱셈을 먼저 해서 부동소수점 오차를 피한다: (10000-8550)/10000*100 = 14.4999… 이지만 145000/10000 = 14.5
  return Math.round(((price - salePrice) * 100) / price)
}

// 카드에 그릴 가격 정보. 할인율이 반올림해 0%면 할인 표시를 하지 않는다.
export const getPriceDisplay = (price: number, salePrice: number | null) => {
  const discountRate = getDiscountRate(price, salePrice)
  if (discountRate === 0 || salePrice === null) {
    return { hasDiscount: false, finalPrice: price, originalPrice: price, discountRate: 0 } as const
  }
  return { hasDiscount: true, finalPrice: salePrice, originalPrice: price, discountRate } as const
}
