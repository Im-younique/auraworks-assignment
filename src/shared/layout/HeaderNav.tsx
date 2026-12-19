'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { getNavCurrent } from './navCurrent'

// 시안에 보이는 메뉴. 스토어만 실제 페이지가 있고 나머지는 이동할 화면이 없어 모양만 둔다.
const NAV_ITEMS = [
  { label: '스토어', href: '/', sectionPrefixes: ['/textbooks/'] },
  { label: 'AI OMR WORK', href: null, sectionPrefixes: [] },
  { label: '챌린지', href: null, sectionPrefixes: [] },
  { label: '히든카이스 소개', href: null, sectionPrefixes: [] },
] as const

type NavListProps = {
  pathname: string | null
}

const linkClass =
  'text-lg font-medium text-muted aria-[current]:text-primary data-[fallback-active]:text-primary'

const NavList = ({ pathname }: NavListProps) => {
  return (
    <ul className="flex items-center gap-8">
      {NAV_ITEMS.map(({ label, href, sectionPrefixes }) => (
        <li key={label}>
          {href ? (
            <Link
              href={href}
              aria-current={pathname ? getNavCurrent(pathname, href, sectionPrefixes) : undefined}
              // 주소를 아직 모를 때(fallback)는 스토어를 활성 모양으로 — 아래 HeaderNavFallback 참고
              data-fallback-active={pathname === null && href === '/' ? '' : undefined}
              className={linkClass}
            >
              {label}
            </Link>
          ) : (
            <span className="cursor-default text-lg font-medium text-muted">{label}</span>
          )}
        </li>
      ))}
    </ul>
  )
}

const HeaderNav = () => {
  const pathname = usePathname()
  return <NavList pathname={pathname} />
}

// cacheComponents에서 usePathname은 주소를 빌드 때 알 수 없는 동적 경로(/textbooks/[id])에서만
// 멈춘다(Suspense 필요). 그때 보이는 자리는 스토어 안의 화면이므로 스토어를 활성 모양으로 그린다.
export const HeaderNavFallback = () => <NavList pathname={null} />

export default HeaderNav
