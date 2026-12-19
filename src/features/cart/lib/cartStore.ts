import type { CartItem } from '@/features/cart/types'
import { parseCartItems } from './cartItems'

// 브라우저 localStorage에 둔 장바구니를 React가 구독하는 외부 저장소(useSyncExternalStore 용).
// - 같은 배열을 다시 돌려줘야 하므로(스냅샷) 읽은 값을 캐시한다.
// - 다른 탭에서 바뀌면 storage 이벤트로 다시 읽는다.
const STORAGE_KEY = 'hidden-kice-cart'

const listeners = new Set<() => void>()
let cache: CartItem[] | null = null

const read = () => {
  try {
    return parseCartItems(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return [] // 저장소를 쓸 수 없는 환경(일부 사생활 보호 모드)
  }
}

const notify = () => {
  for (const listener of listeners) listener()
}

const handleStorage = (event: StorageEvent) => {
  if (event.key !== STORAGE_KEY) return
  cache = read()
  notify()
}

export const cartStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    if (listeners.size === 1) window.addEventListener('storage', handleStorage)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) window.removeEventListener('storage', handleStorage)
    }
  },

  getSnapshot: (): CartItem[] => {
    cache ??= read()
    return cache
  },

  // 서버에는 장바구니가 없다 — null이면 화면은 "아직 모름"(자리표시)으로 그린다.
  getServerSnapshot: (): CartItem[] | null => null,

  update: (change: (items: CartItem[]) => CartItem[]) => {
    cache = change(cartStore.getSnapshot())
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache))
    } catch {
      // 저장 실패해도 이번 방문 동안은 메모리 값으로 동작
    }
    notify()
  },
}
