'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { dismissToast, type Toast, useToast } from '@/shared/lib/toast'

const VISIBLE_MS = 4000

// 토스트 하나. key={toast.id}로 그려서, 새 토스트가 오면 멈춤 상태도 새로 시작한다
// (링크를 눌러 닫히면 mouseleave·blur가 오지 않아, 상태를 바깥에 두면 "멈춤"이 다음 토스트에 남는다).
const ToastItem = ({ toast }: { toast: Toast }) => {
  const [isPaused, setIsPaused] = useState(false)

  // 4초 뒤 사라지지만, 마우스를 올리거나 안의 링크에 포커스가 있으면 기다린다(읽거나 누르기 전에 사라지지 않게)
  useEffect(() => {
    if (isPaused) return
    const timer = setTimeout(() => dismissToast(toast.id), VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [toast.id, isPaused])

  return (
    <div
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
  )
}

// layout에 하나만 둔다. status 영역은 항상 그려 둬서 내용이 바뀌면 스크린 리더가 읽는다.
const Toaster = () => {
  const toast = useToast()
  return (
    <output className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-5">
      {toast && <ToastItem key={toast.id} toast={toast} />}
    </output>
  )
}

export default Toaster
