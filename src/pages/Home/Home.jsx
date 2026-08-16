import AttendanceGrid from './components/AttendanceGrid.jsx'
import CategoryGrid from './components/CategoryGrid.jsx'
import LearningStats from './components/LearningStats.jsx'
import StartBanner from './components/StartBanner.jsx'
import useHomeCopy from './useHomeCopy.js'
import './Home.css'

const TOTAL_DAYS = 60

const CATEGORY_DEFINITIONS = [
  { id: 'words', icon: '📖', path: '/learning/words' },
  { id: 'sentences', icon: '💬', path: '/learning/sentences' },
  { id: 'drama', icon: '⚪', path: '/learning/drama', isReady: false },
  { id: 'travel', icon: '⚪', path: '/learning/travel', isReady: false },
  { id: 'culture', icon: '⚪', path: '/learning/culture' },
  { id: 'newWord', icon: '⚪', path: '/learning/new-word', isReady: false },
]

export function HomeContent({ attendanceCount, copy, learningStats }) {
  const categories = CATEGORY_DEFINITIONS.map((category) => ({
    ...category,
    description: copy.categories.description,
    title: copy.categories.titles[category.id],
  }))

  return (
    <div className="mx-auto w-full max-w-[1128px] min-w-0 space-y-4">
      <div className="flex min-w-0 flex-col gap-4 lg:flex-row">
        <StartBanner copy={copy.startBanner} />

        <div className="flex w-full min-w-0 flex-col gap-3 lg:max-w-[450px]">
          <LearningStats
            wordCount={learningStats.wordCount}
            sentenceCount={learningStats.sentenceCount}
            completionRate={learningStats.completionRate}
            copy={copy.learningStats}
          />
          <AttendanceGrid
            attendanceCount={attendanceCount}
            copy={copy.attendance}
            totalDays={TOTAL_DAYS}
          />
        </div>
      </div>

      <CategoryGrid categories={categories} copy={copy.categories} />
    </div>
  )
}

function Home() {
  const copy = useHomeCopy()

  // Home API 연동 시 실제 데이터 전달이 필요합니다.
  return (
    <section className="mx-auto flex min-h-[240px] w-full max-w-[1128px] items-center justify-center rounded-[16px] border border-[#D9D9D9] bg-white p-6 text-center">
      <div>
        <h1 className="text-xl font-bold text-gray-900">{copy.apiPending.title}</h1>
        <p className="mt-2 text-sm text-gray-500">
          {copy.apiPending.description}
        </p>
      </div>
    </section>
  )
}

export default Home
