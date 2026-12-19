import { defineConfig, devices } from '@playwright/test'

// E2E: 실제 브라우저에서 사용자 흐름 확인. Supabase 응답은 e2e/support/mockSupabase.ts로 가짜 응답.
const port = process.env.E2E_PORT ?? '3100'
const baseURL = `http://localhost:${port}`

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } }, // 시안 기준 폭
    },
  ],
  webServer: {
    // E2E는 가짜 Supabase 주소로 띄운다 — 실제 프로젝트·네트워크에 의존하지 않게.
    command: `npm run dev -- --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    env: {
      NEXT_PUBLIC_SUPABASE_URL: 'https://e2e-mock.supabase.co',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: 'e2e-anon-key',
    },
  },
})
