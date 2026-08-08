import MainLayout from '@/layouts/MainLayout.jsx'
import { HomeContent } from './Home.jsx'

const HOME_PREVIEW_DATA = {
  attendanceCount: 12,
  learningStats: {
    wordCount: 150,
    sentenceCount: 45,
    completionRate: 30,
  },
}

const PREVIEW_NICKNAME = '미리보기 사용자'

export function HomePreviewLayout() {
  return (
    <MainLayout
      homePath="/home-preview"
      userNickname={PREVIEW_NICKNAME}
    />
  )
}

function HomePreview() {
  return <HomeContent {...HOME_PREVIEW_DATA} />
}

export default HomePreview
