-- 교재 테이블 — Supabase 대시보드 SQL Editor에서 실행 (schema.sql → seed.sql 순서)
-- 목록 화면에 필요한 컬럼 + 상세 화면(후순위)용 컬럼(subject·subtitle·description)

create table if not exists public.textbooks (
  id bigint generated always as identity primary key,
  title text not null,
  sale_type text not null check (sale_type in ('single', 'pass')), -- 단품 / 패스
  price integer not null check (price >= 0), -- 정가
  sale_price integer check (sale_price >= 0 and sale_price <= price), -- 할인가, null이면 정가 판매
  cover_image_url text not null,
  subject text not null, -- 과목
  subtitle text,
  description text,
  created_at timestamptz not null default now()
);

comment on table public.textbooks is '스토어 교재(더미 데이터)';
comment on column public.textbooks.sale_price is '할인가. 할인율은 화면에서 (정가-할인가)/정가를 반올림해 계산';

-- 목록 정렬(최신순)과 판매 유형 필터용 인덱스
create index if not exists textbooks_created_at_id_idx on public.textbooks (created_at desc, id desc);
create index if not exists textbooks_sale_type_idx on public.textbooks (sale_type);

-- RLS: 누구나 읽기만 가능. 쓰기 정책이 없으므로 anon 키로는 insert/update/delete가 모두 막힌다.
alter table public.textbooks enable row level security;

drop policy if exists "textbooks are readable by everyone" on public.textbooks;
create policy "textbooks are readable by everyone"
  on public.textbooks for select
  to anon, authenticated
  using (true);

-- Data API(브라우저 조회)에 읽기 권한만 노출
revoke all on public.textbooks from anon, authenticated;
grant select on public.textbooks to anon, authenticated;
