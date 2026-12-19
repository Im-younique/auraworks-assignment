import { expect, test } from '@playwright/test'

import { expectNoA11yViolations } from './support/a11y'
import { mockSupabase } from './support/mockSupabase'

const NAV_PAGES = [
  { label: 'AI OMR WORK', path: '/ai-omr-work' },
  { label: '챌린지', path: '/challenge' },
  { label: '히든카이스 소개', path: '/about' },
]

test.describe('준비 중 페이지', () => {
  for (const { label, path } of NAV_PAGES) {
    test(`메뉴 "${label}": 준비 중 안내, 메뉴는 활성, 홈으로 돌아간다`, async ({ page }) => {
      await mockSupabase(page)
      await page.goto('/')
      const nav = page.getByRole('navigation', { name: '주 메뉴' })

      await nav.getByRole('link', { name: label }).click()
      await expect(page).toHaveURL(new RegExp(`${path}$`))
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('준비 중인 페이지입니다')
      await expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page')
      await expect(nav.getByRole('link', { name: '스토어' })).not.toHaveAttribute('aria-current')
      await expectNoA11yViolations(page)

      await page.getByRole('link', { name: '홈으로 이동' }).click()
      await expect(page).toHaveURL(/\/$/)
      await expect(nav.getByRole('link', { name: '스토어' })).toHaveAttribute(
        'aria-current',
        'page',
      )
    })
  }

  test('마이페이지 아이콘: 준비 중 안내', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: '마이페이지' }).click()

    await expect(page).toHaveURL(/\/mypage$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('준비 중인 페이지입니다')
  })

  test('상세의 바로 구매: 준비 중 안내', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/textbooks/29')
    await page.getByRole('link', { name: '바로 구매' }).click()

    await expect(page).toHaveURL(/\/order$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('준비 중인 페이지입니다')
  })
})
