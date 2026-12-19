type CountBadgeProps = {
  count: number
  // 스크린 리더용 단위 문구. 예) "새 알림 1개", "담긴 교재 2개"
  label: string
}

// 헤더 아이콘 오른쪽 위의 숫자 배지(시안: 보라 원, 9px 숫자). 0이면 그리지 않는다.
const CountBadge = ({ count, label }: CountBadgeProps) => {
  if (count <= 0) return null
  return (
    <span className="absolute -top-1.5 -right-1.5 flex size-3.5 items-center justify-center rounded-full bg-primary text-badge leading-none font-medium text-white">
      <span aria-hidden="true">{count > 99 ? '99+' : count}</span>
      <span className="sr-only">
        {label} {count}개
      </span>
    </span>
  )
}

export default CountBadge
