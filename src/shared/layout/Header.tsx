import Link from 'next/link'
import { Suspense, type ReactNode } from 'react'

import { UserIcon } from '@/shared/ui/icons'

import HeaderNav, { HeaderNavFallback } from './HeaderNav'
import NotificationMenu from './NotificationMenu'

type HeaderProps = {
  // 장바구니 아이콘 자리. shared는 기능(features/cart)을 import하지 않으므로 layout(app)이 넣어 준다.
  cartSlot?: ReactNode
}

const Header = ({ cartSlot }: HeaderProps) => {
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
          {cartSlot && <li>{cartSlot}</li>}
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
