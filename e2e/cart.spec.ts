import { expect, test } from '@playwright/test'

import { expectNoA11yViolations } from './support/a11y'
import { mockSupabase } from './support/mockSupabase'

test.describe('장바구니', () => {
  test('상세에서 담기 → 헤더 배지 → 장바구니에서 수량·삭제, 새로고침해도 유지', async ({
    page,
  }) => {
    await mockSupabase(page)
    await page.goto('/textbooks/29')
    const cartLink = page.getByRole('banner').getByRole('link', { name: /^장바구니/ })

    // 처음엔 비어 있어 배지가 없다(시안의 "1"과 다름)
    await expect(cartLink).toHaveAccessibleName('장바구니')

    await page.getByRole('button', { name: '수량 늘리기' }).click()
    await page.getByRole('button', { name: '장바구니 담기' }).click()
    // 화면 아래 토스트로 알리고(스크린 리더에도 status로 읽힘) 잠시 후 사라진다
    const toast = page.getByTestId('toast')
    await expect(toast).toContainText('장바구니에 담았습니다')
    await expect(toast.getByRole('link', { name: '장바구니 보기' })).toBeVisible()
    await expect(page.getByRole('status').filter({ hasText: '장바구니에 담았습니다' })).toHaveCount(
      1,
    )
    await expect(cartLink).toHaveAccessibleName('장바구니 담긴 교재 1개')
    await expect(toast).toBeHidden({ timeout: 6000 })

    // 같은 교재를 또 담으면 수량이 더해진다
    await page.getByRole('button', { name: '장바구니 담기' }).click()

    await cartLink.click()
    await expect(page).toHaveURL(/\/cart$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('장바구니')
    const quantity = page.getByRole('spinbutton', { name: '2026 Hidden Kice 시즌7 수량' })
    await expect(quantity).toHaveValue('4')
    await expect(page.getByTestId('cart-total')).toHaveText('259,200원') // 64,800 × 4
    await expectNoA11yViolations(page)

    await page.getByRole('button', { name: '2026 Hidden Kice 시즌7 수량 줄이기' }).click()
    await expect(page.getByTestId('cart-total')).toHaveText('194,400원')

    await page.reload()
    await expect(quantity).toHaveValue('3')

    await page.getByRole('button', { name: '2026 Hidden Kice 시즌7 삭제' }).focus()
    await page.keyboard.press('Enter')
    await expect(page.getByText('장바구니가 비어 있습니다')).toBeVisible()
    // 삭제한 버튼이 사라져도 포커스가 body로 빠지지 않고, 삭제 사실을 알린다
    await expect(page.getByRole('heading', { level: 1, name: '장바구니' })).toBeFocused()
    await expect(page.getByTestId('toast')).toContainText('장바구니에서 뺐습니다')
    await expect(cartLink).toHaveAccessibleName('장바구니')

    await page.getByRole('link', { name: '교재 보러 가기' }).click()
    await expect(page).toHaveURL(/\/$/)
  })

  test('주문하기는 준비 중 안내로', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/textbooks/29')
    await page.getByRole('button', { name: '장바구니 담기' }).click()
    await page.goto('/cart')

    await page.getByRole('link', { name: '주문하기' }).click()
    await expect(page).toHaveURL(/\/order$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('준비 중인 페이지입니다')
  })

  test('토스트 링크를 눌러 이동한 뒤 다시 담아도 토스트는 저절로 사라진다', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/textbooks/29')
    const addButton = page.getByRole('button', { name: '장바구니 담기' })
    const toast = page.getByTestId('toast')

    await addButton.click()
    await toast.getByRole('link', { name: '장바구니 보기' }).click()
    await expect(page).toHaveURL(/\/cart$/)
    await page.goBack()

    await addButton.click()
    await expect(toast).toBeVisible()
    await page.mouse.move(0, 0)
    await expect(toast).toBeHidden({ timeout: 6000 })
  })
})
