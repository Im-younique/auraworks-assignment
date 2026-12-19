import { expect, test, type Page } from '@playwright/test'

import { expectNoA11yViolations } from './support/a11y'
import { MOCK_TEXTBOOKS, mockSupabase } from './support/mockSupabase'

const cards = (page: Page) => page.getByRole('region', { name: '교재 목록' }).getByRole('article')
// 숫자 + 숨김 텍스트 "페이지" — 브라우저가 사이에 공백을 넣을 수 있다
const pageButtonName = (number: number) => new RegExp(`^${number}\\s?페이지$`)
const catalog = (page: Page) => page.getByRole('region', { name: '교재 목록' })
const pagination = (page: Page) => page.getByRole('navigation', { name: '페이지 이동' })

test.describe('스토어 목록', () => {
  test('첫 화면: 브라우저에서 교재를 조회해 12개를 그린다(CSR)', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
    const { requests } = await mockSupabase(page)

    await page.goto('/')

    await expect(cards(page)).toHaveCount(12)
    // 데이터는 서버 HTML이 아니라 브라우저의 Supabase 요청으로 들어온다
    expect(requests.length).toBeGreaterThan(0)
    expect(requests[0]?.searchParams.get('limit')).toBe('12')

    const first = cards(page).first()
    await expect(first).toContainText('단품')
    await expect(first).toContainText('40,000원')
    const second = cards(page).nth(1)
    await expect(second).toContainText('76,000원')
    await expect(second).toContainText('15%') // 76,000 → 64,800 = 14.7% 반올림
    await expect(second).toContainText('64,800원')

    await expect(pagination(page).getByRole('button', { name: pageButtonName(1) })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expectNoA11yViolations(page)
    expect(errors).toEqual([])
  })

  test('판매 유형 탭: 패스만 보고 URL에 남긴다', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/')
    await expect(cards(page)).toHaveCount(12)

    await page.getByRole('button', { name: '패스' }).click()

    await expect(page).toHaveURL(/\?type=pass$/)
    await expect(page.getByRole('button', { name: '패스' })).toHaveAttribute('aria-pressed', 'true')
    for (const card of await cards(page).all()) await expect(card).toContainText('패스')

    // 새로고침해도 같은 조건
    await page.reload()
    await expect(page.getByRole('button', { name: '패스' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('페이지 이동: 2·3페이지, 끝에서 다음 버튼 비활성, 뒤로가기', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/')
    await expect(cards(page)).toHaveCount(12)

    await expect(pagination(page).getByRole('button', { name: '이전 페이지' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )

    await pagination(page)
      .getByRole('button', { name: pageButtonName(3) })
      .click()
    await expect(page).toHaveURL(/\?page=3$/)
    await expect(cards(page)).toHaveCount(MOCK_TEXTBOOKS.length - 24)
    // 키보드로 끝 페이지까지 가도 포커스가 버튼에 남는다(disabled면 포커스가 body로 빠진다)
    await page.goBack()
    await expect(cards(page)).toHaveCount(12)
    await page.goto('/?page=2')
    const next = pagination(page).getByRole('button', { name: '다음 페이지' })
    await next.focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\?page=3$/)
    await expect(next).toHaveAttribute('aria-disabled', 'true')
    await expect(next).toBeFocused()
    await page.keyboard.press('Enter') // 끝에서는 눌러도 그대로
    await expect(page).toHaveURL(/\?page=3$/)

    await page.goBack()
    await expect(page).toHaveURL(/\?page=2$/)
    await expect(cards(page)).toHaveCount(12)
  })

  test('검색: Enter로 조회, 결과가 1페이지뿐이면 페이지네이션을 숨긴다', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/')
    await expect(cards(page)).toHaveCount(12)

    const search = page.getByRole('searchbox', { name: '교재명 검색' })
    await search.fill('시즌7')
    await search.press('Enter')

    await expect(page).toHaveURL(/\?q=%EC%8B%9C%EC%A6%8C7$/)
    await expect(cards(page)).toHaveCount(4)
    await expect(pagination(page)).toHaveCount(0)

    // 지우기 버튼 → 전체 목록
    await page.getByRole('button', { name: '검색어 지우기' }).click()
    await expect(search).toHaveValue('')
    await expect(cards(page)).toHaveCount(12)
    // 지우기 버튼이 사라져도 키보드 포커스는 검색창으로
    await expect(search).toBeFocused()
  })

  test('결과 없음: 안내와 전체 보기', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/?q=없는교재')

    await expect(catalog(page).getByRole('status')).toContainText(
      '‘없는교재’에 해당하는 교재가 없습니다',
    )
    await expectNoA11yViolations(page)

    await page.getByRole('button', { name: '전체 교재 보기' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(cards(page)).toHaveCount(12)
    await expect(page.getByRole('searchbox', { name: '교재명 검색' })).toHaveValue('')
  })

  // PostgREST는 패턴의 `*`를 `%`처럼 쓴다 — 이스케이프하지 않으면 `*` 검색이 전체 목록이 된다
  for (const keyword of ['*', '%', '_']) {
    test(`특수 문자 검색 "${keyword}": 글자 그대로 찾는다(와일드카드 아님)`, async ({ page }) => {
      await mockSupabase(page)
      await page.goto(`/?q=${encodeURIComponent(keyword)}`)

      await expect(catalog(page).getByRole('status')).toContainText(
        `‘${keyword}’에 해당하는 교재가 없습니다`,
      )
    })
  }

  // 범위 밖 요청은 Supabase가 전체 개수를 주지 않아(416) 정확한 안내를 할 수 없다 → 1페이지로 보정
  test('없는 페이지: 1페이지로 바꾸고 방문 기록에 남기지 않는다', async ({ page }) => {
    const { requests } = await mockSupabase(page)
    await page.goto('/?type=pass')
    await expect(cards(page)).toHaveCount(12)
    await page.goto('/?type=pass&page=99')

    await expect(page).toHaveURL(/\/\?type=pass$/)
    await expect(cards(page)).toHaveCount(12)
    // 99페이지 요청 1번 → 1페이지 요청 1번(보정이 반복되지 않는다)
    await page.waitForTimeout(500)
    const offsets = requests.slice(-2).map((url) => url.searchParams.get('offset'))
    expect(offsets).toEqual(['1176', '0'])
    await page.goBack()
    await expect(page).toHaveURL(/\/\?type=pass$/)
  })

  test('없는 페이지 + 결과 없는 검색어: 결과 없음 안내', async ({ page }) => {
    await mockSupabase(page)
    await page.goto('/?q=zzz&page=3')

    await expect(page).toHaveURL(/\/\?q=zzz$/)
    await expect(catalog(page).getByRole('status')).toContainText(
      '‘zzz’에 해당하는 교재가 없습니다',
    )
  })

  test('백그라운드 재조회가 실패해도 보고 있던 목록은 유지한다', async ({ page }) => {
    await page.clock.install()
    const { failNext, requests } = await mockSupabase(page)
    await page.goto('/')
    await expect(cards(page)).toHaveCount(12)

    // 상세에 다녀오는 사이 캐시가 오래됨(staleTime 60초) → 돌아오면 재조회, 그 재조회가 모두 실패
    await cards(page).first().getByRole('link').click()
    await expect(page.getByRole('heading', { level: 1, name: /Hidden Kice/ })).toBeVisible()
    const before = requests.length
    failNext(10)
    await page.clock.fastForward(61_000)
    await page.goBack()
    await expect(page).toHaveURL(/\/$/)

    // 재조회 1번 + 재시도 1번이 모두 실패할 때까지 시계를 돌린다
    await expect
      .poll(async () => {
        await page.clock.runFor(1_000)
        return requests.length - before
      })
      .toBe(2)
    await page.clock.runFor(1_000)

    await expect(cards(page)).toHaveCount(12)
    await expect(catalog(page).getByRole('alert')).toHaveCount(0)
  })

  test('조회 실패: 오류 안내 후 다시 시도하면 복구', async ({ page }) => {
    // retry 1회까지 실패시켜 오류 화면을 띄운다
    await mockSupabase(page, { failTimes: 2 })
    await page.goto('/')

    await expect(catalog(page).getByRole('alert')).toContainText('교재 목록을 불러오지 못했습니다')
    await expectNoA11yViolations(page)

    await page.getByRole('button', { name: '다시 시도' }).click()
    await expect(cards(page)).toHaveCount(12)
  })
})
