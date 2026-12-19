#!/bin/sh
# import 경계 규칙(.oxlintrc.json overrides)이 막을 것은 막고 허용할 것은 허용하는지 확인한다.
# 규칙을 고친 뒤 실행: npm run verify:boundaries
# 영역마다 임시 파일을 만들어 oxlint를 돌리고 바로 지운다.
set -u
pass=0
fail=0

check() { # 기대(block|allow) 파일 import문 — 폴더가 없으면(설정에 없는 새 기능 흉내) 만들었다가 지운다
  dir=$(dirname "$2")
  created=$([ -d "$dir" ] && echo no || echo yes)
  mkdir -p "$dir"
  printf '%s\n' "$3" > "$2"
  if npx oxlint "$2" 2>/dev/null | grep -q 'no-restricted-imports'; then got=block; else got=allow; fi
  rm -f "$2"
  [ "$created" = yes ] && rm -rf src/features/newfeature
  if [ "$got" = "$1" ]; then pass=$((pass + 1)); else fail=$((fail + 1)); echo "✗ 기대 $1, 결과 $got: $2 ← $3"; fi
}

# shared는 features·app에 의존하지 않는다
check block src/shared/ui/__case.ts "import '@/features/textbooks/types'"
check block src/shared/ui/__case.ts "import '../../features/textbooks/types'"
check block src/shared/ui/__case.ts "import '@/app/providers'"
# 기능끼리 서로 import하지 않는다 — 규칙에 기능 이름이 없어서, 설정에 없는 새 기능 폴더도 바로 적용된다
check block src/features/banner/components/__case.ts "import '@/features/textbooks/types'"
check block src/features/newfeature/components/__case.ts "import '@/features/cart/hooks/useCart'"
check block src/features/newfeature/components/__case.ts "import '../../textbooks/types'"
check block src/features/newfeature/__case.ts "import '../cart/types'"
check block src/features/newfeature/__case.ts "import '@/features/textbooks'"
check block src/features/cart/__case.ts "import './components/CartView'"
check allow src/features/newfeature/components/__case.ts "import '../lib/rules'"
check allow src/features/newfeature/components/__case.ts "import '@/shared/ui/StatusMessage'"
# 장바구니(cart)와 다른 기능도 서로 모른다 — 둘을 잇는 일은 app(라우트)이 한다
check block src/features/cart/components/__case.ts "import '@/features/textbooks/types'"
check block src/features/cart/components/__case.ts "import '../../textbooks/types'"
check block src/features/textbooks/detail/components/__case.ts "import '@/features/cart/hooks/useCart'"
check block src/features/cart/lib/__case.ts "import '@supabase/supabase-js'"
check block src/shared/layout/__case.ts "import '@/features/cart/components/CartLink'"
# textbooks의 catalog·detail은 서로 import하지 않고, 루트는 둘에 의존하지 않는다
check block src/features/textbooks/catalog/components/__case.ts "import '../../detail/lib/textbookId'"
check block src/features/textbooks/catalog/components/__case.ts "import '../../../cart/types'"
check block src/features/textbooks/lib/__case.ts "import '../../cart/types'"
check block src/features/textbooks/catalog/components/__case.ts "import '@/features/textbooks/detail/hooks/useTextbook'"
check block src/features/textbooks/detail/components/__case.ts "import '../../catalog/lib/catalogParams'"
check block src/features/textbooks/lib/__case.ts "import '../catalog/lib/catalogParams'"
# Supabase는 api/(클라이언트)와 shared/lib/supabase(SDK)에서만
check block src/features/textbooks/catalog/components/__case.ts "import '@/shared/lib/supabase/client'"
check block src/features/textbooks/catalog/components/__case.ts "import '@supabase/supabase-js'"
check block src/app/__case.ts "import '@/shared/lib/supabase/client'"
check block src/features/textbooks/api/__case.ts "import '@supabase/supabase-js'"
# 허용되어야 하는 것
check allow src/features/textbooks/api/__case.ts "import '@/shared/lib/supabase/client'"
check allow src/features/textbooks/catalog/components/__case.ts "import '../../lib/price'"
check allow src/features/textbooks/detail/hooks/__case.ts "import '../../api/textbooks'"
check allow src/features/textbooks/detail/components/__case.ts "import '@/shared/ui/StatusMessage'"
check allow src/shared/lib/supabase/__case.ts "import '@supabase/supabase-js'"
check allow src/app/__case.ts "import '@/features/textbooks/catalog/components/TextbookCatalog'"
check allow src/app/__case.ts "import '@/features/cart/components/CartLink'"
check allow src/features/cart/components/__case.ts "import '@/shared/ui/QuantityStepper'"

echo "import 경계 규칙: 통과 $pass, 실패 $fail"
[ "$fail" -eq 0 ]
