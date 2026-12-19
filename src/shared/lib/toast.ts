import { useSyncExternalStore } from 'react'

// 화면 아래에 잠깐 띄우는 알림(토스트). 한 번에 하나만 — 새 알림이 오면 바꿔 끼운다.
// 어느 기능에서든 showToast()로 띄우고, 그리는 쪽(Toaster)은 layout에 하나만 둔다.
export type Toast = {
  id: number
  message: string
  action?: { label: string; href: string }
}

let current: Toast | null = null
let nextId = 1
const listeners = new Set<() => void>()

const notify = () => {
  for (const listener of listeners) listener()
}

export const showToast = (toast: Omit<Toast, 'id'>) => {
  current = { ...toast, id: nextId++ }
  notify()
}

export const dismissToast = (id: number) => {
  if (current?.id !== id) return // 그사이 새 토스트로 바뀌었으면 그대로 둔다
  current = null
  notify()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const useToast = () =>
  useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  )
