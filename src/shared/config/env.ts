// 브라우저에서 쓰는 공개 환경 변수. NEXT_PUBLIC_ 값은 빌드 때 번들에 그대로 박히므로
// process.env.이름 형태로 직접 써야 한다(동적 접근 process.env[name]은 치환되지 않음).
// anon(publishable) 키는 공개 전제 — 실제 보호는 Supabase RLS(select만 허용)가 맡는다.
export const getSupabaseEnv = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error(
      'Supabase 환경 변수가 없습니다: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY (.env.example 참고)',
    )
  }
  return { url, anonKey }
}
