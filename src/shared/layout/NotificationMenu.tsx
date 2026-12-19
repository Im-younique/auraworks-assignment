'use client'

import { useEffect, useId, useRef, useState } from 'react'

import CountBadge from '@/shared/ui/CountBadge'
import { BellIcon } from '@/shared/ui/icons'

// 알림 기능은 과제 범위 밖이라 고정된 더미 알림 1개를 보여 준다(배지 숫자는 시안 값).
const NOTIFICATIONS = [
  {
    id: 1,
    title: '2026 Hidden Kice 시즌7 패스가 출시되었습니다',
    date: '12.19',
  },
] as const

const NotificationMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  // 열려 있는 동안만: Esc로 닫고 버튼으로 포커스를 돌린다, 바깥을 누르면 닫는다.
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      buttonRef.current?.focus()
    }
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isOpen])

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="relative flex rounded-sm text-icon hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <BellIcon />
        <span className="sr-only">알림</span>
        <CountBadge count={NOTIFICATIONS.length} label="새 알림" />
      </button>

      <section
        id={panelId}
        aria-label="알림"
        hidden={!isOpen}
        className="absolute top-full right-0 z-10 mt-3 w-80 rounded-md border border-line bg-white p-4 break-keep shadow-lg"
      >
        <h2 className="text-sm font-semibold text-ink-strong">알림</h2>
        <ul className="mt-3 space-y-3">
          {NOTIFICATIONS.map(({ id, title, date }) => (
            <li key={id} className="text-sm">
              <p className="text-ink-strong">{title}</p>
              <p className="mt-1 text-xs text-muted">{date}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default NotificationMenu
