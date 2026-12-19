'use client'

import { useRef, useState, type FormEvent } from 'react'

import { CloseIcon, SearchIcon } from '@/shared/ui/icons'

import { KEYWORD_MAX_LENGTH } from '@/features/textbooks/catalog/lib/catalogParams'

type SearchFormProps = {
  keyword: string
  onSearch: (keyword: string) => void
}

// 검색은 Enter(제출) 때만 실행 — 글자마다 요청하지 않고, 한글 조합 중 요청이 나가는 문제도 없다.
const SearchForm = ({ keyword, onSearch }: SearchFormProps) => {
  const [text, setText] = useState(keyword)
  const [syncedKeyword, setSyncedKeyword] = useState(keyword)
  const inputRef = useRef<HTMLInputElement>(null)

  // URL의 검색어가 밖에서 바뀌면(뒤로가기·초기화) 입력창도 맞춘다 — 렌더 중 상태 조정 패턴
  if (keyword !== syncedKeyword) {
    setSyncedKeyword(keyword)
    setText(keyword)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(text)
  }

  const handleClear = () => {
    setText('')
    // 지우기 버튼은 글자가 없으면 사라지므로, 포커스가 페이지 맨 앞으로 튀지 않게 검색창으로 옮긴다
    inputRef.current?.focus()
    if (keyword) onSearch('')
  }

  return (
    <search className="w-full md:w-search">
      <form
        onSubmit={handleSubmit}
        className="flex h-10.5 items-center gap-2 rounded-md border border-line-input bg-white px-2.5 focus-within:border-primary"
      >
        <SearchIcon className="size-5 shrink-0 text-muted" />
        <label htmlFor="textbook-search" className="sr-only">
          교재명 검색
        </label>
        <input
          ref={inputRef}
          id="textbook-search"
          type="search"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="검색"
          maxLength={KEYWORD_MAX_LENGTH}
          enterKeyHint="search"
          className="min-w-0 flex-1 bg-transparent placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {text && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="검색어 지우기"
            className="shrink-0 rounded-sm text-muted hover:text-ink-strong focus-visible:outline-2 focus-visible:outline-primary"
          >
            <CloseIcon className="size-4.5" />
          </button>
        )}
      </form>
    </search>
  )
}

export default SearchForm
