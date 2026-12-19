import { createClient, type SupabaseClient } from '@supabase/supabase-js'

import { getSupabaseEnv } from '@/shared/config/env'

let client: SupabaseClient | null = null

// 브라우저용 Supabase 클라이언트(싱글턴). 처음 쓸 때 만들어서 환경 변수 누락이
// 페이지 전체 오류가 아니라 조회 실패(에러 화면)로 드러나게 한다.
export const getSupabaseClient = () => {
  if (!client) {
    const { url, anonKey } = getSupabaseEnv()
    // 로그인 기능이 없으므로 세션 저장·갱신을 끈다.
    client = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  }
  return client
}
