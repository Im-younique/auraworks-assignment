import Link from 'next/link'
import { Suspense } from 'react'

import CountBadge from '@/shared/ui/CountBadge'
import { CartIcon, UserIcon } from '@/shared/ui/icons'

import HeaderNav, { HeaderNavFallback } from './HeaderNav'
import NotificationMenu from './NotificationMenu'

// 장바구니는 아직 모양만(배지 숫자는 시안 값).
const CART_BADGE = 1

const Header = () => {
  return (
    <header className="bg-white">
      <div className="mx-auto flex h-header max-w-content items-center gap-6 px-5 md:px-10 xl:px-0">
        <Link href="/" className="shrink-0 text-logo font-extrabold tracking-tight text-primary">
          HIDDEN KICE
        </Link>

        <nav aria-label="주 메뉴" className="ml-6 hidden md:block lg:ml-19">
          <Suspense fallback={<HeaderNavFallback />}>
            <HeaderNav />
          </Suspense>
        </nav>

        <ul className="ml-auto flex items-center gap-7">
          <li>
            <button type="button" aria-disabled="true" className="relative flex text-icon">
              <CartIcon />
              <span className="sr-only">장바구니</span>
              <CountBadge count={CART_BADGE} label="담긴 교재" />
            </button>
          </li>
          <li>
            <NotificationMenu />
          </li>
          <li>
            <Link
              href="/mypage"
              className="flex rounded-sm text-icon hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <UserIcon />
              <span className="sr-only">마이페이지</span>
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header
