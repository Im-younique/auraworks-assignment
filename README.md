# 히든카이스 스토어 — 아우라웍스 과제

Next.js + Supabase로 교재 목록을 **브라우저에서(CSR)** 불러와 보여 주는 스토어 페이지입니다.

**배포: https://auraworks-assignment-fawn.vercel.app**

<img src="docs/images/catalog.webp" alt="스토어 목록 화면(1440px): 헤더, 히어로 배너, 검색·판매 유형 필터, 교재 카드 12개, 페이지네이션, 푸터" width="640" /> <img src="docs/images/mobile.webp" alt="스토어 목록 모바일 화면(390px)" width="195" />

## 요구사항

| 요구사항                       | 구현                                                                                               |
| ------------------------------ | -------------------------------------------------------------------------------------------------- |
| Next.js                        | Next.js 16(App Router) · React 19 · TypeScript · Tailwind CSS v4                                   |
| 화면에 보이는 부분 위주        | 시안 한 장을 1440px 기준으로 재현, 검색·판매 유형·페이지네이션은 실제로 동작                       |
| GitHub + Vercel                | `main`에 푸시하면 Vercel 프로덕션 배포                                                             |
| Supabase 더미 교재를 **CSR**로 | 클라이언트에서 TanStack Query로 조회 — 첫 HTML에는 교재 데이터가 없음([확인 방법](#csr-확인-방법)) |
| 확장 가능한 폴더 구조          | `app / features / shared`, 의존 방향을 린트로 강제([폴더 구조](#폴더-구조))                        |
| AI 사용                        | [docs/AI_LOG.md](docs/AI_LOG.md)                                                                   |

## 기능

- 교재 목록: 검색(교재명) · 판매 유형(전체/패스/단품) · 페이지네이션(12개씩). 조건은 URL(`/?q=시즌7&type=pass&page=2`)에 남아 새로고침·공유 가능
- 로딩·오류·결과 없음 화면, 반응형(4·3·2열)
- 시안 밖에서 더한 것: 교재 상세(`/textbooks/[id]`), 장바구니(`/cart`, localStorage), 알림(더미 1개), 화면이 없는 메뉴의 공용 "준비 중" 페이지

### 시안과 다른 점

- **할인율 15%(시안 5%)**: 시안의 정가 76,000원 → 판매가 64,800원은 14.7% 할인이라 표기와 맞지 않습니다. 정가·판매가만 저장하고 할인율은 계산합니다.
- **장바구니 배지**: 실제 담긴 교재 수를 보여 주므로 처음에는 없습니다.
- **색 대비**: 시안의 회색 보조 글자는 WCAG AA 대비에 못 미치지만 시안을 따랐습니다.
- 히어로 "1/5" 카운터와 푸터 링크는 모양만 있습니다.

결정과 이유는 [docs/DECISIONS.md](docs/DECISIONS.md)에 있습니다.

## 실행

```bash
nvm use            # Node 22
npm install
cp .env.example .env.local   # Supabase URL·anon 키 입력
npm run dev        # http://localhost:3000
```

**Supabase 준비**: 프로젝트를 만들고 SQL Editor에서 [`supabase/schema.sql`](supabase/schema.sql) → [`supabase/seed.sql`](supabase/seed.sql) 순서로 실행합니다(테이블, 읽기만 허용하는 RLS, 더미 교재 30개). Project URL과 Publishable(anon) 키를 `.env.local`에 넣습니다. 이 키는 브라우저에 공개되는 키이고, 데이터 보호는 RLS가 맡습니다.

| 명령                        | 내용                                                    |
| --------------------------- | ------------------------------------------------------- |
| `npm run check`             | 타입 → 린트 → 포맷 → 단위 테스트(Vitest) → 빌드         |
| `npm run test:e2e`          | E2E(Playwright + axe 접근성 검사, Supabase는 가짜 응답) |
| `npm run verify:boundaries` | 폴더 의존 규칙이 의도대로 막고 허용하는지 확인          |

## 폴더 구조

```
src/
  app/          # 라우팅과 조립만. 기능끼리 연결하는 곳도 여기
  features/     # 기능 단위 — 새 기능 = 새 폴더
    banner/
    textbooks/  #   types · queryKeys · api(데이터 접근은 여기만) · lib
      catalog/  #   목록 화면 (components · hooks · lib)
      detail/   #   상세 화면
    cart/       #   장바구니
  shared/       # 어느 기능에도 속하지 않는 것: ui · layout · lib · config
supabase/       # schema.sql, seed.sql
e2e/            # Playwright, 가짜 Supabase 응답
```

- **의존은 한 방향**: `app → features → shared`. 기능끼리는 서로 import하지 않습니다. `textbooks` 안의 `catalog`와 `detail`도 서로 모르고, 함께 쓰는 것만 `textbooks` 루트에 둡니다.
- **기능 연결은 `app`이**: 상세 화면은 "장바구니 담기" 자리만, 헤더는 장바구니 아이콘 자리만 비워 두고 라우트가 `cart`의 컴포넌트를 넣습니다. 그래서 `textbooks`와 `cart`는 서로를 모릅니다.
- **데이터 접근은 `api/` 한 곳**: 컴포넌트·훅은 Supabase를 모릅니다. 백엔드를 FastAPI 등으로 바꾸면 `api/`만 고칩니다.
- **상태 위치**: 조회 조건은 URL, 서버 데이터는 TanStack Query 캐시, 컴포넌트 상태는 입력 중인 값뿐입니다.

위 규칙은 `.oxlintrc.json`의 `no-restricted-imports`로 검사합니다(커밋 훅·`npm run check`, CI는 없음). 상위 폴더로 가는 상대 경로(`..`)는 쓰지 않고 `@/` 별칭만 쓰게 해서, 규칙이 폴더 깊이와 무관하게 동작합니다. 새 기능은 "자기 기능만 허용" 블록 하나를 추가하면 되고, 기존 기능의 규칙은 고치지 않습니다.

## CSR 확인 방법

개발자 도구 Network 탭에서 `rest/v1/textbooks?...` 요청이 브라우저에서 나가는 것을 볼 수 있습니다. 페이지 소스(첫 HTML)에는 교재 대신 스켈레톤만 있습니다.
