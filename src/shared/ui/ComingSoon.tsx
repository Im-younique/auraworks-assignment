import PageNotice from './PageNotice'

// 시안에 메뉴·버튼만 있고 화면은 없는 곳(챌린지·마이페이지·구매 등)이 함께 쓰는 안내.
// 각 메뉴는 자기 주소를 가져 헤더가 현재 위치를 표시할 수 있고, 내용은 이 컴포넌트 하나다.
const ComingSoon = () => (
  <PageNotice
    title="준비 중인 페이지입니다"
    description="더 좋은 모습으로 곧 찾아뵙겠습니다."
    linkLabel="홈으로 이동"
  />
)

export default ComingSoon
