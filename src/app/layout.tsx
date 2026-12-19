import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './globals.css'

import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import CartLink from '@/features/cart/components/CartLink'
import Footer from '@/shared/layout/Footer'
import Header from '@/shared/layout/Header'
import Toaster from '@/shared/ui/Toaster'

import Providers from './providers'

const SITE_NAME = '히든카이스 스토어'
const DESCRIPTION = '상위권이 선택한 문제집, 히든카이스 교재 스토어'

// og:image는 app/opengraph-image.png 파일 규칙으로 붙는다. 절대 주소의 기준(metadataBase)은
// Vercel 프로덕션에서 VERCEL_PROJECT_PRODUCTION_URL로 자동 설정된다.
export const metadata: Metadata = {
  title: SITE_NAME,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: DESCRIPTION,
  },
}

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <Header cartSlot={<CartLink />} />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}

export default RootLayout
