import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './globals.css'

import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import Footer from '@/shared/layout/Footer'
import Header from '@/shared/layout/Header'

import Providers from './providers'

export const metadata: Metadata = {
  title: '히든카이스 스토어',
  description: '상위권이 선택한 문제집, 히든카이스 교재 스토어',
}

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export default RootLayout
