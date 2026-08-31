import { useLoaderData } from 'react-router'
import AttendanceGrid from './components/AttendanceGrid.jsx'
import CategoryGrid from './components/CategoryGrid.jsx'
import LearningStats from './components/LearningStats.jsx'
import StartBanner from './components/StartBanner.jsx'
import useHomeCopy from './useHomeCopy.js'
import './Home.css'

const CATEGORY_DEFINITIONS = [
  { id: 'words', icon: '📖', path: '/learning/words' },
  { id: 'sentences', icon: '💬', path: '/learning/sentences' },
  { id: 'drama', icon: '⚪', path: '/learning/drama', isReady: false },
  { id: 'travel', icon: '⚪', path: '/learning/travel', isReady: false },
  { id: 'culture', icon: '⚪', path: '/learning/culture' },
  { id: 'newWord', icon: '⚪', path: '/learning/new-word', isReady: false },
]

export function HomeContent({ attendanceMonths, copy, learningStats }) {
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
            attendanceMonths={attendanceMonths}
            copy={copy.attendance}
          />
        </div>
      </div>

      <CategoryGrid categories={categories} copy={copy.categories} />
    </div>
  )
}

function Home() {
  const copy = useHomeCopy()
  const { attendanceMonths, completionRate, homeSummary } = useLoaderData()

  return (
    <HomeContent
      attendanceMonths={attendanceMonths}
      copy={copy}
      learningStats={{
        wordCount: homeSummary.learnedWordCount,
        sentenceCount: homeSummary.practicedSentenceCount,
        completionRate,
      }}
    />
  )
}

export default Home
