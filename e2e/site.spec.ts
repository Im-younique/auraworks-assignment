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
