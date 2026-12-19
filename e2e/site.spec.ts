import { expect, test } from '@playwright/test'

import { expectNoA11yViolations } from './support/a11y'
import { mockSupabase } from './support/mockSupabase'

test.describe('사이트 공통', () => {
  test('없는 주소: 404 안내 후 스토어로', async ({ page }) => {
    await mockSupabase(page)
    const response = await page.goto('/no-such-page')

    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('페이지를 찾을 수 없습니다')
    await expectNoA11yViolations(page)

    await page.getByRole('link', { name: '스토어로 돌아가기' }).click()
    await expect(page).toHaveURL(/\/$/)
  })

  test('헤더 메뉴: 스토어 화면에서만 현재 위치로 표시', async ({ page }) => {
    await mockSupabase(page)
    const storeLink = page
      .getByRole('navigation', { name: '주 메뉴' })
      .getByRole('link', { name: '스토어' })

    await page.goto('/')
    await expect(storeLink).toHaveAttribute('aria-current', 'page')

    // 상세는 스토어 안의 화면 — 현재 페이지(page)가 아니라 현재 구역(true)
    await page.goto('/textbooks/29')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(storeLink).toHaveAttribute('aria-current', 'true')

    await page.goto('/no-such-page')
    await expect(storeLink).not.toHaveAttribute('aria-current')
  })

  test('알림: 더미 알림 1개를 열고, Esc·바깥 클릭으로 닫는다', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/')
    const bell = page.getByRole('button', { name: /알림/ })
    const panel = page.getByRole('region', { name: '알림' })

    await bell.click()
    await expect(bell).toHaveAttribute('aria-expanded', 'true')
    await expect(panel).toContainText('시즌7')
    await expectNoA11yViolations(page)

    await page.keyboard.press('Escape')
    await expect(panel).toBeHidden()
    await expect(bell).toBeFocused()

    await bell.click()
    await expect(panel).toBeVisible()
    await page.getByRole('heading', { name: '히든카이스', level: 2 }).click()
    await expect(panel).toBeHidden()
    await expect(bell).toHaveAttribute('aria-expanded', 'false')
  })

  test('파비콘과 링크 미리보기(OG) 메타데이터', async ({ page, request }) => {
    await mockSupabase(page)
    await page.goto('/')

    const icon = await page.locator('link[rel="icon"]').first().getAttribute('href')
    expect(icon).toBeTruthy()
    expect((await request.get(icon ?? '')).status()).toBe(200)

    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content')
    expect(ogImage).toMatch(/opengraph-image/)
    expect((await request.get(new URL(ogImage ?? '').pathname)).status()).toBe(200)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      '히든카이스 스토어',
    )
  })
})
