import Link from 'next/link'

import { BellIcon, CartIcon, UserIcon } from '@/shared/ui/icons'

// 시안에 보이는 메뉴. 스토어만 실제 페이지가 있고 나머지는 이동할 화면이 없어 모양만 둔다.
const NAV_ITEMS = [
  { label: '스토어', href: '/' },
  { label: 'AI OMR WORK', href: null },
  { label: '챌린지', href: null },
  { label: '히든카이스 소개', href: null },
] as const

// 화면 밖 기능(장바구니·알림·마이페이지)은 과제 범위가 아니라 버튼 모양만 둔다. 배지 숫자는 시안 값.
const UTILITY_ITEMS = [
  { label: '장바구니', Icon: CartIcon, badge: 1 },
  { label: '알림', Icon: BellIcon, badge: 1 },
  { label: '마이페이지', Icon: UserIcon, badge: 0 },
] as const

const Header = () => {
  return (
    <header className="bg-white">
      <div className="mx-auto flex h-header max-w-content items-center gap-6 px-5 md:px-10 xl:px-0">
        <Link href="/" className="shrink-0 text-logo font-extrabold tracking-tight text-primary">
          HIDDEN KICE
        </Link>

        <nav aria-label="주 메뉴" className="ml-6 hidden md:block lg:ml-19">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <Link
                    href={href}
                    aria-current="true"
                    className="text-lg font-medium text-primary"
                  >
                    {label}
                  </Link>
                ) : (
                  <span className="cursor-default text-lg font-medium text-muted">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <ul className="ml-auto flex items-center gap-7">
          {UTILITY_ITEMS.map(({ label, Icon, badge }) => (
            <li key={label}>
              <button type="button" aria-disabled="true" className="relative flex text-icon">
                <Icon />
                <span className="sr-only">{label}</span>
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex size-3.5 items-center justify-center rounded-full bg-primary text-badge leading-none font-medium text-white">
                    <span className="sr-only">새 항목 </span>
                    {badge}
                    <span className="sr-only">개</span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Header
