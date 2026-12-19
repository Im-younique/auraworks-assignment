import type { SVGProps } from 'react'

// 시안의 선형 아이콘(24px, stroke 1.5). 장식용이라 기본으로 스크린 리더에서 숨긴다.
// 아이콘 묶음은 한 파일에 named export로 둔다(컴포넌트 1파일 1default 규칙의 예외).
type IconProps = SVGProps<SVGSVGElement>

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
} as const

export const CartIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M2.5 3.5h2.2l2.2 11h11.2l2.1-8H6" />
    <circle cx="9" cy="19.5" r="1.3" />
    <circle cx="17" cy="19.5" r="1.3" />
  </svg>
)

export const BellIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 1.5h-15L6 16.5Z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </svg>
)

export const UserIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20.5c0-3.6 3.1-6 7-6s7 2.4 7 6" />
  </svg>
)

export const SearchIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </svg>
)

export const CloseIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2} {...props}>
    <path d="m6.5 6.5 11 11M17.5 6.5l-11 11" />
  </svg>
)

export const ChevronLeftIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2} {...props}>
    <path d="m14.5 6.5-5.5 5.5 5.5 5.5" />
  </svg>
)

export const ChevronRightIcon = (props: IconProps) => (
  <svg {...base} strokeWidth={2} {...props}>
    <path d="m9.5 6.5 5.5 5.5-5.5 5.5" />
  </svg>
)

export const ArrowRightIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M4.5 12h15m-5.5-5.5 5.5 5.5-5.5 5.5" />
  </svg>
)

export const TargetIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="7.5" />
    <circle cx="12" cy="12" r="1" />
    <path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5" />
  </svg>
)

export const ChartIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M3 9.5a9.5 9.5 0 0 1 17 0" />
    <path d="M4.5 21v-5h3v5h-3ZM10.5 21v-8h3v8h-3ZM16.5 21V10h3v11h-3Z" fill="currentColor" />
  </svg>
)

export const TrophyIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M7 3.5h10v5a5 5 0 0 1-10 0v-5Z" />
    <path d="M7 5H3.5v1.5A3.5 3.5 0 0 0 7 10M17 5h3.5v1.5A3.5 3.5 0 0 1 17 10" />
    <path d="M12 13.5v3.5M8.5 20.5h7l-1-3.5h-5l-1 3.5Z" />
  </svg>
)
