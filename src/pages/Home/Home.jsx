import { useLoaderData } from 'react-router'
import {
  LuBookOpen,
  LuMapPin,
  LuMessageCircle,
  LuMessageSquare,
  LuSparkles,
} from 'react-icons/lu'
import AttendanceGrid from './components/AttendanceGrid.jsx'
import CategoryGrid from './components/CategoryGrid.jsx'
import LearningStats from './components/LearningStats.jsx'
import StartBanner from './components/StartBanner.jsx'
import useHomeCopy from './useHomeCopy.js'
import './Home.css'

const CATEGORY_DEFINITIONS = [
  { id: 'words', Icon: LuBookOpen, path: '/learning/words', variant: 'blue' },
  { id: 'sentences', Icon: LuMessageSquare, path: '/learning/sentences', variant: 'green' },
  { id: 'travel', Icon: LuMapPin, path: '/learning/culture/travel', variant: 'green' },
  { id: 'culture', Icon: LuSparkles, path: '/learning/culture/k-culture', variant: 'purple' },
  { id: 'newWord', Icon: LuMessageCircle, path: '/learning/culture/slang', variant: 'orange' },
]

export function HomeContent({ attendanceMonths, copy, learningStats }) {
  const categories = CATEGORY_DEFINITIONS.map((category) => ({
    ...category,
    description: copy.categories.descriptions[category.id],
    title: copy.categories.titles[category.id],
  }))

  return (
    <div className="mx-auto w-full max-w-[1128px] min-w-0 space-y-3 sm:space-y-4">
      <div className="flex min-w-0 flex-col gap-3 sm:gap-4 xl:flex-row">
        <StartBanner copy={copy.startBanner} />

        <div className="flex w-full min-w-0 flex-col gap-3 xl:max-w-[450px]">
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
