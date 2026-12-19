'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { dismissToast, useToast } from '@/shared/lib/toast'

const VISIBLE_MS = 4000

// layout에 하나만 둔다. 4초 뒤 사라지지만, 마우스를 올리거나 안의 링크에 포커스가 있으면
// 기다린다(읽거나 누르기 전에 사라지지 않게).
const Toaster = () => {
  const toast = useToast()
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (!toast || isPaused) return
    const timer = setTimeout(() => dismissToast(toast.id), VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [toast, isPaused])

  return (
    // 항상 그려 둔 status 영역 — 내용이 바뀌면 스크린 리더가 읽는다
    <output className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-5">
      {toast && (
        <div
          key={toast.id}
          data-testid="toast"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="pointer-events-auto flex items-center gap-4 rounded-md bg-ink-strong px-5 py-3.5 text-sm text-white shadow-lg motion-safe:animate-toast-in"
        >
          <span>{toast.message}</span>
          {toast.action && (
            <Link
              href={toast.action.href}
              onClick={() => dismissToast(toast.id)}
              className="rounded-sm font-semibold whitespace-nowrap text-primary-light underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {toast.action.label}
            </Link>
          )}
        </div>
      )}
    </output>
  )
}

export default Toaster
