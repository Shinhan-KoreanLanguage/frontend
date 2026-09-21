import { useEffect, useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router'
import { getLearningContents } from '@/api/learningApi.js'
import DifficultyTabs from '@/components/learning/DifficultyTabs.jsx'
import LearningContentCard from '@/components/learning/LearningContentCard.jsx'
import LearningStatusFilter from '@/components/learning/LearningStatusFilter.jsx'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { learningTranslations } from '@/localization/learningTranslations.js'

const ALL_STATUSES = 'ALL'
const DIFFICULTIES = new Set(['BEGINNER', 'INTERMEDIATE', 'ADVANCED'])
const STATUS_DEFINITIONS = [
  { key: 'all', value: ALL_STATUSES },
  { key: 'unlearned', value: 'NOT_STARTED' },
  { key: 'incorrect', value: 'WRONG' },
  { key: 'completed', value: 'COMPLETED' },
]

function SentenceLearning() {
  const [searchParams] = useSearchParams()
  const requestedDifficulty = searchParams.get('difficulty')
  const requestedStatus = searchParams.get('status')
  const [selectedDifficulty, setSelectedDifficulty] = useState(() =>
    DIFFICULTIES.has(requestedDifficulty) ? requestedDifficulty : 'BEGINNER',
  )
  const [selectedStatus, setSelectedStatus] = useState(() =>
    STATUS_DEFINITIONS.some(({ value }) => value === requestedStatus)
      ? requestedStatus
      : ALL_STATUSES,
  )
  const [contentItems, setContentItems] = useState([])
  const [errorMessage, setErrorMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy = learningTranslations[language] ?? learningTranslations[DEFAULT_LANGUAGE]
  const sentenceCopy = copy.sentenceLearning
  const difficultyOptions = Object.entries(sentenceCopy.levels).map(([id, difficulty]) => ({
    id: id.toUpperCase(),
    ...difficulty,
  }))
  const statusOptions = STATUS_DEFINITIONS.map(({ key, value }) => ({
    label: sentenceCopy.statuses[key],
    value,
  }))

  useEffect(() => {
    const controller = new AbortController()

    async function loadContents() {
      setIsLoading(true)
      setErrorMessage('')

      try {
        const data = await getLearningContents(
          {
            categoryId: 2,
            categoryType: 'BASIC',
            contentType: 'SENTENCE',
            difficulty: selectedDifficulty,
            page: 0,
            size: 20,
            sort: 'contentId,ASC',
            status: selectedStatus === ALL_STATUSES ? undefined : selectedStatus,
          },
          { signal: controller.signal },
        )

        setContentItems(data.content)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setContentItems([])
        setErrorMessage(
          error instanceof Error ? error.message : sentenceCopy.errorMessage,
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadContents()

    return () => controller.abort()
  }, [selectedDifficulty, selectedStatus, sentenceCopy.errorMessage])

  return (
    <section
      aria-labelledby="sentence-learning-title"
      className="flex h-full min-h-0 w-full flex-col pt-3 sm:pt-4"
    >
      <header className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1
            className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]"
            id="sentence-learning-title"
          >
            {sentenceCopy.title}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
            {sentenceCopy.description}
          </p>
        </div>

        <LearningStatusFilter
          label={sentenceCopy.statusFilterLabel}
          onChange={setSelectedStatus}
          options={statusOptions}
          value={selectedStatus}
        />
      </header>

      <div className="mt-5 grid min-h-0 flex-1 gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="min-h-0 rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="mb-4 text-lg font-bold text-slate-950">
            {sentenceCopy.difficultyTitle}
          </h2>
          <DifficultyTabs
            ariaLabel={sentenceCopy.difficultyAriaLabel}
            levels={difficultyOptions}
            onChange={setSelectedDifficulty}
            value={selectedDifficulty}
          />
        </aside>

        <div className="min-h-0 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          {isLoading ? (
            <p className="py-16 text-center text-sm text-slate-500" role="status">
              {sentenceCopy.loadingMessage}
            </p>
          ) : errorMessage ? (
            <p className="py-16 text-center text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          ) : contentItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {contentItems.map((item) => (
                <LearningContentCard
                  actionLabel={sentenceCopy.startAction}
                  badgeLabel={sentenceCopy.statuses[
                    STATUS_DEFINITIONS.find(({ value }) => value === item.status)?.key
                  ]}
                  description={item.meaning}
                  key={item.contentId}
                  title={item.text}
                  to={`/learning/practice/${item.contentId}`}
                  variant="sentence"
                />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-slate-500" role="status">
              {sentenceCopy.emptyMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default SentenceLearning
