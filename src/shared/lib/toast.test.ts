import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { dismissToast, showToast, useToast } from './toast'

describe('toast', () => {
  it('띄운 토스트를 구독자가 받고, 닫으면 사라진다', () => {
    const { result } = renderHook(() => useToast())
    expect(result.current).toBeNull()

    act(() => showToast({ message: '담았습니다' }))
    expect(result.current?.message).toBe('담았습니다')

    act(() => dismissToast(result.current?.id ?? -1))
    expect(result.current).toBeNull()
  })

  it('새 토스트로 바뀐 뒤 예전 토스트의 닫기 요청(늦게 끝난 타이머)은 무시한다', () => {
    const { result } = renderHook(() => useToast())
    act(() => showToast({ message: '첫 번째' }))
    const firstId = result.current?.id ?? -1
    act(() => showToast({ message: '두 번째' }))

    act(() => dismissToast(firstId))
    expect(result.current?.message).toBe('두 번째')
  })
})
