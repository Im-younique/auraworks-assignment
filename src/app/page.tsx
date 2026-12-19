import HeroBanner from '@/features/banner/components/HeroBanner'

// 라우트는 조립만 한다.
const HomePage = () => {
  return (
    <>
      <h1 className="sr-only">히든카이스 스토어</h1>
      <HeroBanner />
    </>
  )
}

export default HomePage
