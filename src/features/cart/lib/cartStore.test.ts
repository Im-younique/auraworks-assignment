import { beforeEach, describe, expect, it, vi } from 'vitest'

import { addCartItem } from './cartItems'

const book = { textbookId: 1, title: '시즌7', coverImageUrl: '/a.webp', unitPrice: 64800 }

// 모듈 안의 캐시를 매 테스트 새로 시작한다
const loadStore = async () => {
  vi.resetModules()
  return (await import('./cartStore')).cartStore
}

describe('cartStore', () => {
  beforeEach(() => window.localStorage.clear())

  it('localStorage에 저장하고, 구독자에게 알리고, 같은 스냅샷을 돌려준다', async () => {
    const store = await loadStore()
    const listener = vi.fn()
    store.subscribe(listener)

    store.update((items) => addCartItem(items, book, 2))

    expect(listener).toHaveBeenCalledTimes(1)
    expect(store.getSnapshot()).toBe(store.getSnapshot())
    expect(JSON.parse(window.localStorage.getItem('hidden-kice-cart') ?? '[]')).toEqual([
      { ...book, quantity: 2 },
    ])
  })

  it('새로 열어도 저장된 장바구니를 읽는다', async () => {
    window.localStorage.setItem('hidden-kice-cart', JSON.stringify([{ ...book, quantity: 3 }]))
    const store = await loadStore()
    expect(store.getSnapshot()).toEqual([{ ...book, quantity: 3 }])
  })

  it('다른 탭에서 바뀌면(storage 이벤트) 다시 읽는다', async () => {
    const store = await loadStore()
    const listener = vi.fn()
    store.subscribe(listener)
    expect(store.getSnapshot()).toEqual([])

    window.localStorage.setItem('hidden-kice-cart', JSON.stringify([{ ...book, quantity: 1 }]))
    window.dispatchEvent(new StorageEvent('storage', { key: 'hidden-kice-cart' }))

    expect(listener).toHaveBeenCalledTimes(1)
    expect(store.getSnapshot()).toEqual([{ ...book, quantity: 1 }])
  })
})
