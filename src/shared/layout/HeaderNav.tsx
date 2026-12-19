'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { getNavCurrent } from './navCurrent'

// 시안에 보이는 메뉴. 스토어 외에는 공용 "준비 중" 화면으로 간다(app/(coming-soon)).
const NAV_ITEMS = [
  { label: '스토어', href: '/', sectionPrefixes: ['/textbooks/'] },
  { label: 'AI OMR WORK', href: '/ai-omr-work', sectionPrefixes: [] },
  { label: '챌린지', href: '/challenge', sectionPrefixes: [] },
  { label: '히든카이스 소개', href: '/about', sectionPrefixes: [] },
] as const

type NavListProps = {
  pathname: string | null
}

const linkClass =
  'rounded-sm text-lg font-medium text-muted hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[current]:text-primary aria-[current]:hover:text-primary data-[fallback-active]:text-primary'

const NavList = ({ pathname }: NavListProps) => {
  return (
    <ul className="flex items-center gap-8">
      {NAV_ITEMS.map(({ label, href, sectionPrefixes }) => (
        <li key={label}>
          <Link
            href={href}
            aria-current={pathname ? getNavCurrent(pathname, href, sectionPrefixes) : undefined}
            // 주소를 아직 모를 때(fallback)는 스토어를 활성 모양으로 — 아래 HeaderNavFallback 참고
            data-fallback-active={pathname === null && href === '/' ? '' : undefined}
            className={linkClass}
          >
            {label}
          </Link>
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
