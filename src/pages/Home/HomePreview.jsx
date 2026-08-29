import MainLayout from '@/layouts/MainLayout.jsx'
import { HomeContent } from './Home.jsx'
import useHomeCopy from './useHomeCopy.js'

const HOME_PREVIEW_DATA = {
  attendanceMonths: [
    {
      year: 2026,
      month: 7,
      attendedDates: ['2026-07-01', '2026-07-03'],
      attendedDayCount: 2,
    },
    {
      year: 2026,
      month: 8,
      attendedDates: ['2026-08-02'],
      attendedDayCount: 1,
    },
  ],
  learningStats: {
    wordCount: 150,
    sentenceCount: 45,
    completionRate: 30,
  },
}

export function HomePreviewLayout() {
  const copy = useHomeCopy()

  return (
    <MainLayout
      homePath="/home-preview"
      userNickname={copy.previewNickname}
    />
  )
}

function HomePreview() {
  const copy = useHomeCopy()

  return <HomeContent {...HOME_PREVIEW_DATA} copy={copy} />
}

export default HomePreview
