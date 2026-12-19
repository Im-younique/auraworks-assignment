const FOOTER_LINKS = ['회사소개', '이용약관', '개인정보처리방침'] as const

const Footer = () => {
  return (
    <footer className="mt-22 pb-11 text-sm text-subtle">
      <div className="mx-auto max-w-content px-5 md:px-10 xl:px-0">
        <ul className="flex items-center gap-3">
          {FOOTER_LINKS.map((label, index) => (
            <li key={label} className="flex items-center gap-3">
              {index > 0 && <span aria-hidden="true">|</span>}
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <address className="mt-2 leading-5.25 not-italic">
          <p>
            (주)히든카이스 | 대표: 안영호 | 사업자등록번호: 735-87-02522 (
            <span className="underline">사업자정보확인</span>)
          </p>
          <p>
            주소: 경기도 고양시 일산서구 일현로 97-11, 56F | 통신판매업신고: 제 2024-고양일산서-1209
            | 이메일: Hidden_kice@naver.com
          </p>
        </address>
        <p className="mt-2">Copyright © 2026 히든카이스. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
