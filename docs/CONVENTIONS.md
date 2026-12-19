# 코드 컨벤션

> 목표: **한 줄씩 따라 읽을 수 있는 단순한 코드.** 기존에 쓰던 규칙을 Next.js에 맞게 줄였다.
> 자동 검사로 막을 수 있는 것은 도구가 막고, 도구가 못 잡는 것만 이 문서로 지킨다.

## 1. 자동 검사

| 언제                  | 무엇                                                                 | 설정                                                                      |
| --------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| AI가 파일을 수정할 때 | Prettier → oxlint, 실패하면 오류가 AI에게 돌아감                     | `.claude/settings.json` → `scripts/claude-post-edit.sh`                   |
| 커밋 직전             | 포맷·린트·타입·관련 단위 테스트·비밀 값, 커밋 메시지 형식            | `lefthook.yml`, `scripts/check-secrets.sh`, `scripts/check-commit-msg.sh` |
| 손으로                | `npm run check`(타입→린트→포맷→단위→빌드), `npm run check:all`(+E2E) | `package.json`                                                            |

- 린트 경고도 실패(`--deny-warnings`). 규칙을 끌 땐 `// oxlint-disable-next-line 규칙 -- 이유`.
- 커밋 훅 건너뛰기(`--no-verify`) 금지.

## 2. 구조·이름

- 구조는 README "폴더 구조". 의존 방향 `app → features → shared`, 기능끼리 import 금지. 기능 안의 화면 폴더(`textbooks/catalog`·`detail`)끼리도 import 금지 — 둘이 함께 쓰는 것은 기능 루트로 올린다.
- 데이터 접근(Supabase)은 `features/<기능>/api/`에만. 컴포넌트에서 클라이언트를 직접 부르지 않는다.
- 위 규칙은 `.oxlintrc.json` `overrides`의 `no-restricted-imports`가 강제한다. **상위 폴더로 가는 상대 경로(`..`) 금지** — 같은 폴더는 `./`, 그 밖은 `@/` 별칭. 그래서 규칙이 폴더 깊이와 무관하다. **새 기능 폴더를 만들면** "기능별 규칙"에 `feature(이름)` 블록 하나를 추가한다(기존 블록은 그대로). 추가하지 않으면 기본 규칙이 `@/features` 전체를 막아 바로 드러난다. 주의: ① override는 같은 파일에 여러 개가 맞으면 뒤의 것이 규칙을 통째로 덮어쓰므로 넓은 범위 → 좁은 범위 순서로 두고 영역마다 금지 목록 전체를 적는다 ② oxlint는 부정(`!`) 패턴에 걸리면 그 뒤 패턴을 보지 않으므로, `!`가 있는 그룹은 맨 뒤에 둔다. 고친 뒤 `npm run verify:boundaries`.
- 파일 하나에 책임 하나. 컴포넌트는 **화살표 함수 + default export**, 훅·유틸·타입은 named export. 예외: `shared/ui/icons.tsx`(아이콘 묶음).
- 이름: 컴포넌트 `PascalCase`, 훅 `useXxx`, 불리언 `is/has/can`, 상수 `UPPER_SNAKE_CASE`, 핸들러 props `onXxx`·내부 `handleXxx`.
- import는 `@/` 별칭. 상대 경로는 같은 폴더(`./`)만.
- 테스트는 대상 옆 `*.test.ts`.

## 3. React·Next.js

- `app/`의 `page.tsx`·`layout.tsx`는 서버 컴포넌트로 두고 조립만. 상태·조회가 필요한 곳만 `'use client'`.
- 교재 데이터는 **클라이언트에서 조회**(과제 요구사항). 서버 컴포넌트에서 fetch하지 않는다.
- `useSearchParams`를 쓰는 컴포넌트는 `<Suspense>` 안에(없으면 빌드 실패 — Next 16 문서).
- 서버 데이터는 TanStack Query, 조회 조건은 URL. `useState`로 서버 데이터를 복사하지 않는다.
- `useEffect`는 외부 시스템 동기화에만. 리스트 `key`는 데이터 `id`(자리표시자만 예외, 이유 주석).
- Next 16은 학습 데이터와 다를 수 있다 — 새 API를 쓸 땐 `node_modules/next/dist/docs/`를 먼저 확인.

## 4. TypeScript

- `any`·`!` 금지. 외부 값(DB 응답·URL 쿼리)은 검사 함수로 좁힌 뒤 사용(`toTextbook`, `parseCatalogParams`).
- 고정 선택지는 `as const` 배열 + 유니온(`SALE_TYPES`), `enum` 금지. 타입만 가져올 땐 `import type`.

## 5. 스타일 (Tailwind v4)

- 시안 값은 `src/app/globals.css`의 `@theme` 토큰으로만(`text-primary`, `w-search`, `aspect-cover`). 새 값은 토큰부터 추가하고 출처를 주석으로.
- 기본 스케일(`mt-9`, `gap-4`)은 그대로 사용. 예외로 grid 열 템플릿(`grid-cols-[5.5rem_1fr]`)과 자식 선택자(`[&>*]:`)는 임의 값 허용. 클래스 순서는 Prettier 플러그인이 정렬.
- 상태 스타일은 속성 선택자로(`aria-pressed:`, `aria-[current=page]:`, `aria-busy:`) — 상태와 접근성 속성이 함께 움직인다.

## 6. 접근성

- 시맨틱 태그 우선(`search`, `fieldset`, `nav`, `article`, `del`). 이동은 `a`, 동작은 `button`.
- 버튼 이름에 보이는 글자를 포함(숨김 텍스트로 보충). 아이콘만 있는 버튼은 숨김 텍스트 필수.
- 상태 변화는 `aria-live`(결과 개수)·`role="alert"`(오류)·`role="status"`(결과 없음)로 알림.
- 새 화면 상태를 만들면 E2E에서 `expectNoA11yViolations(page)`. 색 대비는 시안 색 유지로 예외(DECISIONS).
- 애니메이션은 `motion-safe:`.

## 7. 보안

- 브라우저에는 `NEXT_PUBLIC_` 공개 값만(Supabase URL·anon 키). service_role 키는 사용하지 않는다.
- 테이블은 RLS로 **읽기만** 허용(`supabase/schema.sql`).
- `.env*`(예시 제외)·`docs/ref/` 커밋 금지 — 커밋 훅이 막는다.
- 검색어는 LIKE 특수 문자를 이스케이프하고 길이 제한(50자). 화면에는 React 텍스트로만 렌더링.

## 8. 테스트

- 순수 함수(`lib/`)는 단위 테스트 필수, `it.each` 표로 정상·경계·오류.
- E2E는 실제 브라우저 흐름만. **Supabase는 항상 가짜 응답**(`e2e/support/mockSupabase.ts`) — 모든 spec은 `page.goto` 전에 `mockSupabase(page)`.
- Next 16은 같은 폴더에서 개발 서버를 하나만 띄운다. 이미 `npm run dev`가 떠 있으면 E2E가 새 서버를 못 띄우므로 끄거나, 가짜 Supabase 환경으로 띄운 서버를 `E2E_PORT`로 재사용.

## 9. Git

- 커밋 메시지 `type: 한국어 요약` (Init·feat·fix·refactor·test·docs·chore·style·perf), 본문은 "왜".
