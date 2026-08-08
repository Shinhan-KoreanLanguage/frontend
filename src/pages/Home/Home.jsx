import './Home.css'

import StartBanner from './components/StartBanner.jsx'
import LearningStats from './components/LearningStats.jsx'
import AttendanceGrid from './components/AttendanceGrid.jsx'
import CategoryGrid from './components/CategoryGrid.jsx'

const TOTAL_DAYS = 60

const CATEGORIES = [
  { title: '단어 학습', description: '단계별 발음과 단어를 연습해보세요', icon: '📖', path: '/learning/words' },
  { title: '문장 학습', description: '단계별 발음과 단어를 연습해보세요', icon: '💬', path: '/learning/sentences' },
  { title: '드라마 대사', description: '단계별 발음과 단어를 연습해보세요', icon: '⚪', path: '/learning/drama', isReady: false },
  { title: '여행 회화', description: '단계별 발음과 단어를 연습해보세요', icon: '⚪', path: '/learning/travel', isReady: false },
  { title: 'K-문화 표현', description: '단계별 발음과 단어를 연습해보세요', icon: '⚪', path: '/learning/culture' },
  { title: '신조어 학습', description: '단계별 발음과 단어를 연습해보세요', icon: '⚪', path: '/learning/new-word', isReady: false },
]

export function HomeContent({ attendanceCount, learningStats }) {
  return (
    <div className="mx-auto w-full max-w-[1128px] min-w-0 space-y-4">
      <div className="flex min-w-0 flex-col gap-4 lg:flex-row">
        <StartBanner />

        <div className="flex w-full min-w-0 flex-col gap-3 lg:max-w-[450px]">
          <LearningStats
            wordCount={learningStats.wordCount}
            sentenceCount={learningStats.sentenceCount}
            completionRate={learningStats.completionRate}
          />
          <AttendanceGrid attendanceCount={attendanceCount} totalDays={TOTAL_DAYS} />
        </div>
      </div>

      <CategoryGrid categories={CATEGORIES} />
    </div>
  )
}

function Home() {
  //Home API 연동 시 loader작성 필요
  return (
    <section className="mx-auto flex min-h-[240px] w-full max-w-[1128px] items-center justify-center rounded-[16px] border border-[#D9D9D9] bg-white p-6 text-center">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Home API 준비 중입니다.</h1>
        <p className="mt-2 text-sm text-gray-500">
          현재 Home UI는 개발용 /home-preview 경로에서 확인할 수 있습니다.
        </p>
      </div>
    </section>
  )
}

export default Home
