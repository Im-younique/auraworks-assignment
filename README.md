# 히든카이스 스토어 — 아우라웍스 과제

Next.js + Supabase로 교재 목록을 **브라우저에서(CSR)** 불러와 보여 주는 스토어 페이지입니다.

**배포: https://auraworks-assignment-fawn.vercel.app**

<img src="docs/images/catalog.webp" alt="스토어 목록 화면(1440px): 헤더, 히어로 배너, 검색·판매 유형 필터, 교재 카드 12개, 페이지네이션, 푸터" width="640" /> <img src="docs/images/mobile.webp" alt="스토어 목록 모바일 화면(390px)" width="195" />

## 요구사항 → 구현

| 요구사항                       | 구현                                                                                                              | 확인 위치                                                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Next.js로 작업                 | Next.js 16(App Router) · React 19 · TypeScript · Tailwind CSS v4                                                  | `src/app/`                                                                                                               |
| 화면에 보이는 부분 위주        | 시안(design.png) 한 장의 UI 전체를 1440px 기준으로 재현. 보이는 컨트롤(검색·판매 유형·페이지네이션)은 실제로 동작 | [화면 명세](docs/REQUIREMENTS.md)                                                                                        |
| GitHub + Vercel 배포           | 공개 저장소, `main` 푸시 시 Vercel 프로덕션 자동 배포                                                             | 위 배포 URL                                                                                                              |
| Supabase 더미 교재를 **CSR**로 | 클라이언트 컴포넌트에서 TanStack Query로 조회. 서버가 보내는 첫 HTML에는 교재 데이터가 없음                       | [`api/textbooks.ts`](src/features/textbooks/api/textbooks.ts), [CSR 확인 방법](#csr-확인-방법), [`supabase/`](supabase/) |
| 확장 가능한 폴더 구조          | `app / features / shared` + 의존 방향을 **린트로 강제**                                                           | [폴더 구조](#폴더-구조)                                                                                                  |
| AI 사용 가능                   | 사용 내역과 검증 방법 기록                                                                                        | [docs/AI_LOG.md](docs/AI_LOG.md)                                                                                         |

### 품질 확인

- 테스트: 단위 83개(Vitest) · E2E 28개(Playwright, 접근성 axe·레이아웃 밀림 포함) · import 경계 규칙 24개 — `npm run check:all`, `npm run verify:boundaries`
- Lighthouse(배포본, 12/19): **데스크톱** 성능 99 · 접근성 96 · 권장사항 100 · SEO 100 / **모바일** 성능 90(느린 4G 가정, LCP 3.3초 — 렌더링을 막는 CSS 19KB) · CLS 0. 접근성 감점은 아래 색 대비 한 항목.

### 범위와 한계

- **화면이 없는 곳은 "준비 중"**: 헤더의 스토어 외 메뉴·마이페이지·바로 구매·주문하기는 각자 주소(`/challenge` 등)를 갖고 공용 "준비 중" 화면을 보여 줍니다(헤더에 현재 메뉴 표시, "홈으로 이동"). 알림은 고정된 더미 알림 1개.
- **동작하지 않는 것(시안에만 있는 모양)**: 히어로 "1/5" 카운터(슬라이드 1장), 푸터 링크. "히든카이스 시리즈 보기"는 목록으로 스크롤합니다.
- **장바구니 배지**: 시안은 "1"이지만 실제 담긴 교재 수를 보여 주므로 처음에는 없습니다(담으면 생김).
- **시안 밖에서 정한 것**: 로딩·오류·결과 없음 화면, 없는 페이지는 1페이지로 보정, 반응형(4·3·2열), 1페이지뿐이면 페이지네이션 숨김, 할인율 계산 규칙 — 이유는 [docs/DECISIONS.md](docs/DECISIONS.md).
- **할인율이 시안(5%)과 다른 이유**: 시안의 할인율 표기는 가격과 맞지 않습니다(정가 76,000원 → 판매가 64,800원은 14.7%). 정가·판매가만 저장하고 할인율은 계산해 반올림한 값(15%)을 표시합니다.
- **후순위로 추가한 것**: 교재 상세(`/textbooks/[id]`, Figma AI 참고 시안. 카드를 누르면 이동), 장바구니(`/cart`, 브라우저 localStorage에 저장 — 로그인·주문 서버 없음).
- 색 대비: 시안의 회색 보조 글자(#979ca5 등)는 WCAG AA 대비 기준에 못 미치지만 시안을 따랐습니다(접근성 검사에서 대비 항목만 제외, 나머지 WCAG A·AA 통과).

<details>
<summary>교재 상세 화면</summary>

<img src="docs/images/detail.webp" alt="교재 상세 화면: 표지, 판매 유형, 가격과 할인율, 수량, 총 상품 금액, 상품 정보" width="640" />

</details>

### 문서

- 요구사항·화면 명세: [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- 선택과 이유: [docs/DECISIONS.md](docs/DECISIONS.md) · 코드 규칙: [docs/CONVENTIONS.md](docs/CONVENTIONS.md) · AI 사용 기록: [docs/AI_LOG.md](docs/AI_LOG.md)

## 기능

- 헤더 · 히어로 배너 · 푸터 (시안 재현, 정적)
- 교재 목록: Supabase `textbooks` 테이블을 클라이언트 컴포넌트에서 조회(TanStack Query)
  - 검색(교재명, Enter) · 판매 유형(전체/패스/단품) · 페이지네이션(12개씩, 1페이지뿐이면 숨김)
  - 조건은 URL 쿼리(`/?q=시즌7&type=pass&page=2`)에 남아 새로고침·뒤로가기·공유 가능
  - 로딩(스켈레톤) · 오류(다시 시도) · 결과 없음 화면, 마지막보다 뒤 페이지는 1페이지로 보정
  - 가격: 정가·판매가 저장, 할인율은 계산(반올림)
- 교재 상세(`/textbooks/[id]`, 후순위 참고 시안 design2): 카드 클릭 → id로 CSR 단건 조회, 수량에 따른 총 금액, 없는 교재 안내
- 장바구니(`/cart`): 상세에서 담기 → 헤더 배지, 수량 변경·삭제·총액, 새로고침·다른 탭에서도 유지(localStorage)
- 헤더: 현재 메뉴 표시, 알림 창(더미 1개), 화면이 없는 메뉴는 공용 "준비 중" 화면
- 반응형: 1280↑ 4열(시안) · 768↑ 3열 · 그 아래 2열

## 실행

```bash
nvm use            # Node 22
npm install
cp .env.example .env.local   # Supabase URL·anon 키 입력
npm run dev        # http://localhost:3000
```

### Supabase 준비

1. Supabase 프로젝트 생성
2. 대시보드 **SQL Editor**에서 [`supabase/schema.sql`](supabase/schema.sql) → [`supabase/seed.sql`](supabase/seed.sql) 순서로 실행
   - 테이블 + RLS(누구나 **읽기만** 가능, 쓰기 정책 없음) + 더미 교재 30개
3. **Project Settings → API Keys**의 Project URL(`https://<id>.supabase.co`, 뒤에 `/rest/v1` 없이)과 Publishable(또는 legacy anon) 키를 `.env.local`에 입력
   - anon 키는 브라우저에 공개되는 키입니다. 데이터 보호는 RLS가 맡고, service_role 키는 쓰지 않습니다.

### 스크립트

| 명령                | 내용                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------- |
| `npm run dev`       | 개발 서버                                                                             |
| `npm run check`     | 타입 → 린트 → 포맷 확인 → 단위 테스트 → 빌드                                          |
| `npm run test:e2e`  | E2E(Playwright, Supabase는 가짜 응답) — 목록·탭·검색·페이지·오류·상세·404·접근성(axe) |
| `npm run check:all` | `check` + E2E                                                                         |

커밋 때 lefthook이 포맷·린트·타입·관련 테스트·비밀 값·커밋 메시지 형식을 검사합니다.

## 폴더 구조

**라우트(app) / 기능(features) / 공용(shared)** 세 층으로 나누고, 의존 방향을 린트로 강제합니다.

```
src/
  app/                                # 라우팅만 — 페이지는 조립만 하고 로직이 없다
    layout.tsx                        #   폰트, Header·Footer·Toaster, Providers
                                      #     (Header가 비워 둔 장바구니 자리에 CartLink를 넣는 조립)
    providers.tsx                     #   TanStack Query 클라이언트
    page.tsx                          #   스토어: HeroBanner + <Suspense> TextbookCatalog
    textbooks/[id]/                   #   상세: <Suspense> + TextbookDetailWithCart
                                      #     (상세가 비워 둔 "장바구니 담기" 자리에 cart의 버튼을 넣는 조립)
    cart/page.tsx                     #   장바구니: CartView
    (coming-soon)/                    #   준비 중: ai-omr-work·challenge·about·mypage·order → 공용 ComingSoon
    globals.css                       #   디자인 토큰(@theme) — 색·크기는 여기서만
  features/                           # 기능 단위. 새 기능 = 새 폴더
    banner/components/HeroBanner.tsx
    textbooks/
      types.ts                        #   Textbook, SaleType, CatalogQuery — 목록·상세 공통(도메인)
      queryKeys.ts                    #   TanStack Query 키 — 목록·상세 캐시를 한곳에서 관리
      api/textbooks.ts                #   Supabase 조회(데이터 접근은 여기만) + DB 행 → 화면 타입 변환
      lib/price.ts                    #   할인율·가격 표시(순수 함수 + 테스트)
      catalog/                        #   목록 화면
        components/                   #     TextbookCatalog(상태 선택) → SearchForm·SaleTypeTabs·TextbookGrid·TextbookCard …
        hooks/                        #     useTextbooks(CSR 조회), useCatalogParams(URL ↔ 조회 조건)
        lib/catalogParams.ts          #     URL 값 검사·직렬화
      detail/                         #   상세 화면
        components/                   #     TextbookDetail(상태 선택) → TextbookDetailView
        hooks/useTextbook.ts          #     CSR 단건 조회
        lib/textbookId.ts             #     주소의 id 검사
    cart/                             # 장바구니(textbooks를 모른다 — 담을 정보는 app이 넘겨 준다)
      lib/cartItems.ts                #   담기·수량·삭제·총액(순수 함수) + localStorage 값 검사
      lib/cartStore.ts                #   localStorage ↔ React(useSyncExternalStore), 다른 탭 동기화
      hooks/useCart.ts
      components/                     #   CartLink(헤더 배지), AddToCartButton, CartView
  shared/                             # 어느 기능에도 속하지 않는 것
    config/env.ts                     #   공개 환경 변수 읽기·검사
    lib/supabase/client.ts            #   브라우저용 Supabase 클라이언트(싱글턴)
    lib/                              #   pagination, quantity(1~99), formatPrice
    layout/                           #   Header(현재 메뉴·알림, 장바구니는 자리만), Footer
    ui/                               #   Pagination, QuantityStepper, CountBadge, StatusMessage, PageNotice·ComingSoon, 아이콘
supabase/                             # schema.sql(테이블·RLS), seed.sql(더미 30개)
e2e/                                  # Playwright + 가짜 Supabase 응답
public/images/                        # 히어로·표지 WebP
```

### 설계 원칙

- **의존 방향은 한쪽으로**: `app → features → shared`. 기능끼리는 서로 import하지 않습니다. 기능 폴더를 지워도 그 라우트만 사라집니다.
- **기능을 잇는 일은 `app`이**: 상세(textbooks)는 "장바구니 담기" 자리만, 헤더(shared)는 장바구니 아이콘 자리만 비워 두고, 라우트가 그 자리에 `cart`의 컴포넌트를 넣습니다. 장바구니를 빼면 그 조립 두 곳만 지우면 됩니다.
- **기능 안에서도 화면끼리 독립**: `textbooks/catalog`와 `textbooks/detail`은 서로 import하지 않고, 둘이 함께 쓰는 것(타입·조회·쿼리 키·가격 규칙)만 `textbooks` 루트에 둡니다. 루트는 화면 폴더에 의존하지 않습니다.
- **데이터 접근은 `api/` 한 곳**: 컴포넌트·훅은 Supabase를 모릅니다. 백엔드를 FastAPI 등으로 바꾸면 `api/textbooks.ts`만 고치면 됩니다.
- **화면 상태와 데이터 분리**: 조회 조건은 URL, 서버 데이터는 TanStack Query 캐시, 컴포넌트 `useState`는 입력 중인 검색어·수량뿐입니다.

### 규칙은 도구가 지킵니다

위 의존 규칙은 `.oxlintrc.json`의 폴더별 `no-restricted-imports`로 강제됩니다. 어기면 린트(커밋 훅·`npm run check`)가 실패합니다.

| 위치                                          | 막는 import                                                                              |
| --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `shared/**`                                   | `features`, `app`, Supabase(클라이언트 파일 제외)                                        |
| `features/banner/**`, `features/cart/**`      | 다른 기능, `app`, Supabase                                                               |
| `features/textbooks/**` 루트                  | 다른 기능, `app`, 자기 하위 화면(`catalog`·`detail`), Supabase(`api/`만 클라이언트 허용) |
| `features/textbooks/catalog/**` ↔ `detail/**` | 서로, 다른 기능, `app`, Supabase                                                         |
| `app/**`                                      | Supabase(조회는 기능의 `api/`를 거친다)                                                  |

규칙이 막을 것은 막고 허용할 것은 허용하는지는 `npm run verify:boundaries`가 영역마다 임시 파일로 확인합니다(24개 경우).

### 확장해 본 기록

상세 페이지(후순위 시안)를 추가하는 커밋은 **473줄을 더하는 동안 기존 코드는 6줄만 고쳤습니다**. 고친 곳은 카드에 링크를 단 것과 같은 기능 폴더의 타입·조회 함수 추가뿐이고, 목록 로직·`shared`·다른 기능은 그대로였습니다. 이후 목록·상세를 `catalog`·`detail`로 나눴고, 장바구니는 새 기능 폴더(`features/cart`)로 붙였습니다 — 기존 기능에서 바뀐 것은 상세의 "담기" 자리(prop 하나)와 공용으로 올린 수량 조절·가격 표기뿐이고, 두 기능은 서로를 import하지 않습니다(린트가 막음).

## CSR 확인 방법

브라우저 개발자 도구 Network 탭에서 `rest/v1/textbooks?...` 요청이 **브라우저에서** 나가는 것을 볼 수 있습니다. 서버가 보내는 첫 HTML에는 교재 데이터가 없고(스켈레톤), 하이드레이션 후 조회합니다.
