// 원화 표기: 64800 → "64,800원" (교재 목록·상세·장바구니 공통)
export const formatPrice = (won: number) => `${won.toLocaleString('ko-KR')}원`
