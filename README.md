# 히든카이스 스토어 — 아우라웍스 과제

Next.js + Supabase로 교재 목록을 **브라우저에서(CSR)** 불러와 보여 주는 스토어 페이지입니다.

- 배포: https://auraworks-assignment-fawn.vercel.app
- 저장소: https://github.com/Im-younique/auraworks-assignment
- 요구사항·화면 명세: [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- 선택과 이유: [docs/DECISIONS.md](docs/DECISIONS.md) · 코드 규칙: [docs/CONVENTIONS.md](docs/CONVENTIONS.md) · AI 사용 기록: [docs/AI_LOG.md](docs/AI_LOG.md)

## 기능

- 헤더 · 히어로 배너 · 푸터 (시안 재현, 정적)
- 교재 목록: Supabase `textbooks` 테이블을 클라이언트 컴포넌트에서 조회(TanStack Query)
  - 검색(교재명, Enter) · 판매 유형(전체/패스/단품) · 페이지네이션(12개씩, 1페이지뿐이면 숨김)
  - 조건은 URL 쿼리(`/?q=시즌7&type=pass&page=2`)에 남아 새로고침·뒤로가기·공유 가능
  - 로딩(스켈레톤) · 오류(다시 시도) · 결과 없음 · 없는 페이지 화면
  - 가격: 정가·판매가 저장, 할인율은 계산(반올림)
- 교재 상세(`/textbooks/[id]`, 후순위 참고 시안 design2): 카드 클릭 → id로 CSR 단건 조회, 수량에 따른 총 금액, 없는 교재 안내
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

| 명령                | 내용                                                                         |
| ------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`       | 개발 서버                                                                    |
| `npm run check`     | 타입 → 린트 → 포맷 확인 → 단위 테스트 → 빌드                                 |
| `npm run test:e2e`  | E2E(Playwright, Supabase는 가짜 응답) — 목록·탭·검색·페이지·오류·접근성(axe) |
| `npm run check:all` | `check` + E2E                                                                |

커밋 때 lefthook이 포맷·린트·타입·관련 테스트·비밀 값·커밋 메시지 형식을 검사합니다.

## 폴더 구조

**라우트(app) / 기능(features) / 공용(shared)** 세 층으로 나누고, 의존 방향을 린트로 강제합니다.

```
src/
  app/                                # 라우팅만 — 페이지는 조립만 하고 로직이 없다
    layout.tsx                        #   폰트, Header·Footer, Providers
    providers.tsx                     #   TanStack Query 클라이언트
    page.tsx                          #   스토어: HeroBanner + <Suspense> TextbookCatalog
    textbooks/[id]/page.tsx           #   상세: <Suspense> TextbookDetail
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
        components/                   #     TextbookDetail(상태 선택) → TextbookDetailView·QuantityStepper
        hooks/useTextbook.ts          #     CSR 단건 조회
        lib/                          #     textbookId(주소 검사), quantity(1~99)
  shared/                             # 어느 기능에도 속하지 않는 것
    config/env.ts                     #   공개 환경 변수 읽기·검사
    lib/supabase/client.ts            #   브라우저용 Supabase 클라이언트(싱글턴)
    lib/pagination.ts                 #   페이지 번호 계산
    layout/                           #   Header, Footer
    ui/                               #   Pagination, StatusMessage, 아이콘
supabase/                             # schema.sql(테이블·RLS), seed.sql(더미 30개)
e2e/                                  # Playwright + 가짜 Supabase 응답
public/images/                        # 히어로·표지 WebP
```

### 설계 원칙

- **의존 방향은 한쪽으로**: `app → features → shared`. 기능끼리는 서로 import하지 않습니다. 기능 폴더를 지워도 그 라우트만 사라집니다.
- **기능 안에서도 화면끼리 독립**: `textbooks/catalog`와 `textbooks/detail`은 서로 import하지 않고, 둘이 함께 쓰는 것(타입·조회·쿼리 키·가격 규칙)만 `textbooks` 루트에 둡니다. 루트는 화면 폴더에 의존하지 않습니다.
- **데이터 접근은 `api/` 한 곳**: 컴포넌트·훅은 Supabase를 모릅니다. 백엔드를 FastAPI 등으로 바꾸면 `api/textbooks.ts`만 고치면 됩니다.
- **화면 상태와 데이터 분리**: 조회 조건은 URL, 서버 데이터는 TanStack Query 캐시, 컴포넌트 `useState`는 입력 중인 검색어·수량뿐입니다.

### 규칙은 도구가 지킵니다

위 의존 규칙은 `.oxlintrc.json`의 폴더별 `no-restricted-imports`로 강제됩니다. 어기면 린트(커밋 훅·`npm run check`)가 실패합니다.

| 위치                                          | 막는 import                                                                              |
| --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `shared/**`                                   | `features`, `app`, Supabase(클라이언트 파일 제외)                                        |
| `features/banner/**`                          | 다른 기능(`textbooks`), `app`, Supabase                                                  |
| `features/textbooks/**` 루트                  | 다른 기능, `app`, 자기 하위 화면(`catalog`·`detail`), Supabase(`api/`만 클라이언트 허용) |
| `features/textbooks/catalog/**` ↔ `detail/**` | 서로, 다른 기능, `app`, Supabase                                                         |
| `app/**`                                      | Supabase(조회는 기능의 `api/`를 거친다)                                                  |

규칙이 막을 것은 막고 허용할 것은 허용하는지는 `npm run verify:boundaries`가 영역마다 임시 파일로 확인합니다(17개 경우).

### 확장해 본 기록

상세 페이지(후순위 시안)를 추가하는 커밋은 **473줄을 더하는 동안 기존 코드는 6줄만 고쳤습니다**. 고친 곳은 카드에 링크를 단 것과 같은 기능 폴더의 타입·조회 함수 추가뿐이고, 목록 로직·`shared`·다른 기능은 그대로였습니다. 이후 목록·상세를 `catalog`·`detail`로 나눠 다음 화면(예: 장바구니)을 추가할 때도 같은 방식이 되게 했습니다.

## CSR 확인 방법

브라우저 개발자 도구 Network 탭에서 `rest/v1/textbooks?...` 요청이 **브라우저에서** 나가는 것을 볼 수 있습니다. 서버가 보내는 첫 HTML에는 교재 데이터가 없고(스켈레톤), 하이드레이션 후 조회합니다.
