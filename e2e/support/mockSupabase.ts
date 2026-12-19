import type { Page, Route } from '@playwright/test'

// Supabase REST(PostgREST) 가짜 응답. 실제 프로젝트·네트워크 없이 목록 조회를 매번 같게 재현한다.
// supabase-js가 보내는 형태: GET /rest/v1/textbooks?select=…&order=…&offset=0&limit=12&title=ilike.%검색어%&sale_type=eq.pass

export type MockTextbookRow = {
  id: number
  title: string
  sale_type: 'single' | 'pass'
  price: number
  sale_price: number | null
  cover_image_url: string
  subject: string
  subtitle: string | null
  description: string | null
}

// 30개(3페이지). 첫 페이지는 시안 순서(단품, 패스, 패스, 패스, …)
export const MOCK_TEXTBOOKS: MockTextbookRow[] = Array.from({ length: 30 }, (_, index) => {
  const isSingle = [0, 6, 8].includes(index) || (index >= 12 && index % 3 === 0)
  const season = 7 - Math.floor(index / 4)
  return {
    id: 30 - index,
    title: `2026 Hidden Kice 시즌${Math.max(season, 1)}${index >= 12 ? ` ${index}호` : ''}`,
    sale_type: isSingle ? 'single' : 'pass',
    price: isSingle ? 40000 : 76000,
    sale_price: isSingle ? null : 64800,
    cover_image_url: isSingle ? '/images/cover-single.webp' : '/images/cover-pass.webp',
    subject: '수학',
    subtitle: '2026학년도 수능 대비 수학 실전 모의고사',
    description: '시간을 재고 한 회를 끝까지 풀어보세요.',
  }
})

const CORS_HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': 'GET, OPTIONS',
  'access-control-expose-headers': 'content-range',
}

// PostgREST ilike 패턴 → 정규식. 실제처럼 `%`와 `*`는 아무 글자 여러 개, `_`는 한 글자,
// `\`는 다음 글자를 글자 그대로. (예전에는 `%`를 지우고 includes로 비교해 와일드카드 버그를 못 잡았다)
const likeToRegExp = (pattern: string) => {
  let source = ''
  for (let index = 0; index < pattern.length; index += 1) {
    const char = pattern[index]
    if (char === '\\') {
      index += 1
      source += (pattern[index] ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    } else if (char === '%' || char === '*') source += '.*'
    else if (char === '_') source += '.'
    else source += char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }
  return new RegExp(`^${source}$`, 'is')
}

const filterRows = (rows: MockTextbookRow[], url: URL) => {
  const title = url.searchParams.get('title') // "ilike.%시즌7%"
  const saleType = url.searchParams.get('sale_type') // "eq.pass"
  const id = url.searchParams.get('id') // "eq.30" (상세 단건 조회)
  return rows.filter((row) => {
    if (title) {
      if (!likeToRegExp(title.replace(/^ilike\./, '')).test(row.title)) return false
    }
    if (saleType && row.sale_type !== saleType.replace(/^eq\./, '')) return false
    if (id && String(row.id) !== id.replace(/^eq\./, '')) return false
    return true
  })
}

type MockOptions = {
  rows?: MockTextbookRow[]
  // 처음 N번은 500 오류로 응답(재시도 흐름 확인용)
  failTimes?: number
  delayMs?: number
}

export const mockSupabase = async (page: Page, options: MockOptions = {}) => {
  const { rows = MOCK_TEXTBOOKS, delayMs = 0 } = options
  let remainingFailures = options.failTimes ?? 0
  const requests: URL[] = []

  await page.route('**/rest/v1/textbooks**', async (route: Route) => {
    if (route.request().method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: CORS_HEADERS })
      return
    }
    const url = new URL(route.request().url())
    requests.push(url)
    if (delayMs) await new Promise((resolve) => setTimeout(resolve, delayMs))

    if (remainingFailures > 0) {
      remainingFailures -= 1
      await route.fulfill({
        status: 500,
        headers: CORS_HEADERS,
        json: { code: 'XX000', message: 'mock failure', details: null, hint: null },
      })
      return
    }

    const filtered = filterRows(rows, url)
    const offset = Number(url.searchParams.get('offset') ?? 0)
    const limit = Number(url.searchParams.get('limit') ?? filtered.length)
    const total = filtered.length

    if (offset > 0 && offset >= total) {
      await route.fulfill({
        status: 416,
        headers: { ...CORS_HEADERS, 'content-range': `*/${total}` },
        json: {
          code: 'PGRST103',
          message: 'Requested range not satisfiable',
          details: null,
          hint: null,
        },
      })
      return
    }

    const slice = filtered.slice(offset, offset + limit)
    const range = slice.length ? `${offset}-${offset + slice.length - 1}/${total}` : `*/${total}`
    await route.fulfill({
      status: 200,
      headers: { ...CORS_HEADERS, 'content-range': range },
      json: slice,
    })
  })

  return {
    requests,
    // 이후 요청 N번을 500으로 실패시킨다(백그라운드 재조회 실패 확인용)
    failNext: (times: number) => {
      remainingFailures = times
    },
  }
}
