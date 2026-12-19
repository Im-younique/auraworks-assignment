// 주 메뉴의 현재 위치 표시(aria-current).
// 정확히 그 페이지면 'page', 그 메뉴 안의 하위 화면(예: 스토어의 교재 상세)이면 'true', 아니면 없음.
export const getNavCurrent = (
  pathname: string,
  href: string,
  sectionPrefixes: readonly string[] = [],
) => {
  if (pathname === href) return 'page'
  if (sectionPrefixes.some((prefix) => pathname.startsWith(prefix))) return 'true'
  return undefined
}
