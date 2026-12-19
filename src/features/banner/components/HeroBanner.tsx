import Image from 'next/image'

import { ArrowRightIcon, ChartIcon, TargetIcon, TrophyIcon } from '@/shared/ui/icons'

const FEATURES = [
  { title: '실전 적중', description: '출제 경향을 꿰뚫는 문제', Icon: TargetIcon },
  { title: '난이도별 구성', description: '단계별로 완성하는 실력', Icon: ChartIcon },
  { title: '검증된 결과', description: '합격생이 증명한 선택', Icon: TrophyIcon },
] as const

// 정적 배너(데이터 없음). 시안의 "1/5"는 캐러셀을 뜻하지만 슬라이드는 1장만 있어 표시만 한다(후순위).
// 글자는 이미지가 아니라 HTML로 — 선명도·검색·스크린 리더를 위해. 이미지는 오른쪽 교재 부분만 쓴다.
const HeroBanner = () => {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden bg-hero-bg text-white">
      <div className="relative mx-auto max-w-frame xl:h-hero">
        <Image
          src="/images/hero-books.webp"
          alt="히든카이스 2026 시즌7 교재 세 권"
          width={840}
          height={490}
          priority
          className="pointer-events-none absolute top-0 right-0 hidden h-full w-auto max-w-none xl:block"
        />

        <div className="relative mx-auto flex h-full max-w-content flex-col px-5 pt-12 pb-20 md:px-10 xl:px-2.5 xl:pt-19 xl:pb-0">
          <p className="text-lg tracking-eyebrow text-hero-accent">HIDDEN KICE —</p>
          <h2
            id="hero-heading"
            className="mt-5 text-4xl font-extrabold md:text-5xl xl:text-hero-title"
          >
            히든카이스
          </h2>
          <p className="mt-3 text-2xl md:text-4xl xl:text-hero-subtitle">
            모두가 푸는 건 이유가 있습니다
          </p>
          <p className="mt-4 text-hero-muted md:text-lg">
            상위권이 선택한 문제집, 결과로 증명된 실전 대비서
          </p>

          <ul className="mt-9 flex flex-col gap-4 md:flex-row md:items-center md:gap-0">
            {FEATURES.map(({ title, description, Icon }) => (
              <li
                key={title}
                className="flex items-center gap-3 border-hero-divider md:pr-4 md:not-first:border-l md:not-first:pl-4"
              >
                <Icon className="size-8 shrink-0 text-hero-accent" />
                <div>
                  <p className="text-sm font-bold text-hero-accent">{title}</p>
                  <p className="mt-1 text-xs">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href="#catalog"
            className="mt-7.5 flex h-10 w-54 items-center justify-between rounded-sm border border-hero-accent px-6 text-sm font-medium text-hero-accent transition-colors hover:bg-hero-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-accent"
          >
            히든카이스 시리즈 보기
            <ArrowRightIcon className="size-4.5" />
          </a>
        </div>

        <p
          aria-hidden="true"
          className="absolute right-5 bottom-6 rounded-full bg-black/60 px-4 py-1 text-sm md:right-10 xl:bottom-7.5"
        >
          1/5
        </p>
      </div>
    </section>
  )
}

export default HeroBanner
