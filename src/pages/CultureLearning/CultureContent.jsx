import { useEffect, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router'
import { getLearningContents } from '@/api/learningApi.js'
import LearningContentCard from '@/components/learning/LearningContentCard.jsx'
import LearningStatusFilter from '@/components/learning/LearningStatusFilter.jsx'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { learningTranslations } from '@/localization/learningTranslations.js'

const ALL_STATUSES = 'ALL'
const CATEGORY_IDS = {
  travel: 5,
  'k-culture': 3,
  slang: 4,
}
const STATUS_DEFINITIONS = [
  { key: 'all', value: ALL_STATUSES },
  { key: 'unlearned', value: 'NOT_STARTED' },
  { key: 'incorrect', value: 'WRONG' },
  { key: 'completed', value: 'COMPLETED' },
]

function CultureContent() {
  const [selectedStatus, setSelectedStatus] = useState(ALL_STATUSES)
  const [contentItems, setContentItems] = useState([])
  const [errorMessage, setErrorMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const { category } = useParams()
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy = learningTranslations[language] ?? learningTranslations[DEFAULT_LANGUAGE]
  const contentCopy = copy.cultureContent
  const categoryCopy = contentCopy.categories[category]
  const categoryId = CATEGORY_IDS[category]

  useEffect(() => {
    const controller = new AbortController()

    async function loadContents() {
      if (!categoryId) {
        setContentItems([])
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setErrorMessage('')

      try {
        const data = await getLearningContents(
          {
            categoryId,
            categoryType: 'CULTURE',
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
          error instanceof Error ? error.message : contentCopy.errorMessage,
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadContents()

    return () => controller.abort()
  }, [categoryId, contentCopy.errorMessage, selectedStatus])

  if (!category || !categoryCopy || !categoryId) {
    return (
      <section aria-labelledby="invalid-culture-title" className="w-full pt-3 sm:pt-4">
        <h1 className="text-2xl font-bold text-slate-950" id="invalid-culture-title">
          {contentCopy.invalidCategoryTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {contentCopy.invalidCategoryDescription}
        </p>
        <Link
          className="mt-5 inline-flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          to="/learning/culture"
        >
          {contentCopy.backAction}
        </Link>
      </section>
    )
  }

  const statusOptions = STATUS_DEFINITIONS.map(({ key, value }) => ({
    label: contentCopy.statuses[key],
    value,
  }))

  return (
    <section
      aria-labelledby="culture-content-title"
      className="flex h-full min-h-0 w-full flex-col pt-3 sm:pt-4"
    >
      <header className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1
            className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]"
            id="culture-content-title"
          >
            {categoryCopy.title}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
            {categoryCopy.description}
          </p>
        </div>

        <LearningStatusFilter
          id="culture-status-filter"
          label={contentCopy.statusFilterLabel}
          onChange={setSelectedStatus}
          options={statusOptions}
          value={selectedStatus}
        />
      </header>

      <div className="mt-5 min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        {isLoading ? (
          <p className="py-16 text-center text-sm text-slate-500" role="status">
            {contentCopy.loadingMessage}
          </p>
        ) : errorMessage ? (
          <p className="py-16 text-center text-sm text-red-600" role="alert">
            {errorMessage}
          </p>
        ) : contentItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {contentItems.map((item) => (
              <LearningContentCard
                actionLabel={contentCopy.startAction}
                badgeLabel={contentCopy.statuses[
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
            {contentCopy.emptyMessage}
          </p>
        )}
      </div>
    </section>
  )
}

export default CultureContent
