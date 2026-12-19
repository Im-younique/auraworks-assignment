import { expect, test } from '@playwright/test'

import { expectNoA11yViolations } from './support/a11y'
import { mockSupabase } from './support/mockSupabase'

test.describe('교재 상세 (후순위 화면)', () => {
  test('목록 카드를 누르면 상세로 이동해 CSR로 단건 조회한다', async ({ page }) => {
    const { requests } = await mockSupabase(page)
    await page.goto('/')

    // 두 번째 카드: 패스, 76,000 → 64,800
    await page.getByRole('region', { name: '교재 목록' }).getByRole('link').nth(1).click()

    await expect(page).toHaveURL(/\/textbooks\/29$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('2026 Hidden Kice 시즌7')
    await expect(page.getByText('64,800원').first()).toBeVisible()
    expect(requests.some((url) => url.searchParams.get('id') === 'eq.29')).toBe(true)

    // 수량에 따라 총 금액
    await page.getByRole('button', { name: '수량 늘리기' }).click()
    await expect(page.getByRole('spinbutton', { name: '수량' })).toHaveValue('2')
    await expect(page.getByText('129,600원')).toBeVisible()
    await expect(page.getByRole('button', { name: '수량 줄이기' })).toBeEnabled()

    // 직접 입력: 지우고 새로 입력할 수 있고, 칸을 벗어나면 1~99로 맞춘다
    const quantityInput = page.getByRole('spinbutton', { name: '수량' })
    await quantityInput.click()
    await quantityInput.press('End')
    await quantityInput.press('Backspace')
    await expect(quantityInput).toHaveValue('')
    await quantityInput.pressSequentially('5')
    await expect(quantityInput).toHaveValue('5')
    await expect(page.getByText('324,000원')).toBeVisible()
    await quantityInput.fill('')
    await quantityInput.blur()
    await expect(quantityInput).toHaveValue('5')

    await expectNoA11yViolations(page)

    // 브레드크럼 "패스" → 패스 목록
    await page
      .getByRole('navigation', { name: '현재 위치' })
      .getByRole('link', { name: '패스' })
      .click()
    await expect(page).toHaveURL(/\/\?type=pass$/)
  })

  test('불러오는 동안 레이아웃이 밀리지 않는다(CLS)', async ({ page }) => {
    await mockSupabase(page, { delayMs: 300 })
    await page.goto('/textbooks/29')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('2026 Hidden Kice 시즌7')

    const shift = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          new PerformanceObserver((list) => {
            const entries = list.getEntries() as (PerformanceEntry & { value: number })[]
            resolve(entries.reduce((sum, entry) => sum + entry.value, 0))
          }).observe({ type: 'layout-shift', buffered: true })
          setTimeout(() => resolve(0), 500)
        }),
    )
    // 좋음 기준 0.1 미만
    expect(shift).toBeLessThan(0.1)
  })

  for (const path of ['/textbooks/999', '/textbooks/abc']) {
    test(`없는 교재 ${path}: 안내 후 스토어로`, async ({ page }) => {
      await mockSupabase(page)
      await page.goto(path)

      await expect(page.getByRole('main').getByRole('status')).toContainText(
        '교재를 찾을 수 없습니다',
      )
      await page.getByRole('button', { name: '스토어로 돌아가기' }).click()
      await expect(page).toHaveURL(/\/$/)
    })
  }
})
