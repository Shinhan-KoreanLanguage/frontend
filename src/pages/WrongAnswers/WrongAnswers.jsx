import { useEffect, useRef, useState } from 'react'
import { useOutletContext } from 'react-router'
import { getWrongAnswers } from '@/api/wrongAnswerApi.js'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { wrongAnswerTranslations } from '@/localization/wrongAnswerTranslations.js'
import WrongAnswerCard from './components/WrongAnswerCard.jsx'
import WrongAnswerControls from './components/WrongAnswerControls.jsx'

const CATEGORY_KEYS = {
  '음절 학습': 'syllable',
  '단어 학습': 'word',
  '문장 학습': 'sentence',
  '일상 회화': 'dailyConversation',
  '여행 회화': 'travelConversation',
  'K-문화 표현': 'kCulture',
  '신조어/밈': 'slang',
}

const INITIAL_PAGE_INFO = {
  page: 0,
  totalElements: 0,
  totalPages: 0,
  hasNext: false,
}

function getWrongAnswerPage(page, signal) {
  return getWrongAnswers(
    {
      tab: 'ALL',
      solved: false,
      page,
      size: 20,
      sort: 'lastAttemptedAt,DESC',
    },
    { signal },
  )
}

function createPageInfo(data) {
  return {
    page: data.page,
    totalElements: data.totalElements,
    totalPages: data.totalPages,
    hasNext: data.hasNext && data.page + 1 < data.totalPages,
  }
}

function appendUniqueWrongAnswers(currentItems, nextItems) {
  const currentIds = new Set(currentItems.map((item) => item.wrongId))

  return [
    ...currentItems,
    ...nextItems.filter((item) => !currentIds.has(item.wrongId)),
  ]
}

function getErrorMessage(error) {
  return error instanceof Error ? error.message : ''
}

function getWrongAnswerDescription(item) {
  return item.meaning || item.standardPronunciationText
}

function getCategoryLabel(categoryName, copy) {
  const categoryKey = CATEGORY_KEYS[categoryName]

  return categoryKey ? copy.categories[categoryKey] : categoryName
}

function WrongAnswers() {
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy =
    wrongAnswerTranslations[language] ??
    wrongAnswerTranslations[DEFAULT_LANGUAGE]
  const [contentItems, setContentItems] = useState([])
  const [pageInfo, setPageInfo] = useState(INITIAL_PAGE_INFO)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [loadMoreError, setLoadMoreError] = useState(null)
  const [filters, setFilters] = useState({
    tab: 'ALL',
    categoryId: '',
    difficulty: '',
    keyword: '',
    sort: 'lastAttemptedAt,DESC',
  })
  const loadMoreControllerRef = useRef(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadFirstPage() {
      setIsLoading(true)
      setLoadError(null)

      try {
        const data = await getWrongAnswerPage(0, controller.signal)

        setContentItems(data.content)
        setPageInfo(createPageInfo(data))
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setContentItems([])
        setPageInfo(INITIAL_PAGE_INFO)
        setLoadError(getErrorMessage(error))
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadFirstPage()

    return () => {
      controller.abort()
      loadMoreControllerRef.current?.abort()
    }
  }, [])

  const updateFilter = (key, value) => {
    setFilters((currentFilters) =>
      currentFilters[key] === value
        ? currentFilters
        : { ...currentFilters, [key]: value },
    )
  }

  const handleLoadMore = async () => {
    if (loadMoreControllerRef.current || !pageInfo.hasNext) {
      return
    }

    const controller = new AbortController()
    loadMoreControllerRef.current = controller
    setIsLoadingMore(true)
    setLoadMoreError(null)

    try {
      const data = await getWrongAnswerPage(
        pageInfo.page + 1,
        controller.signal,
      )

      setContentItems((currentItems) =>
        appendUniqueWrongAnswers(currentItems, data.content),
      )
      setPageInfo(createPageInfo(data))
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return
      }

      setLoadMoreError(getErrorMessage(error))
    } finally {
      if (loadMoreControllerRef.current === controller) {
        loadMoreControllerRef.current = null

        if (!controller.signal.aborted) {
          setIsLoadingMore(false)
        }
      }
    }
  }

  return (
    <section
      aria-labelledby="wrong-answers-title"
      className="flex h-full min-h-0 w-full flex-col pt-3 sm:pt-4"
    >
      <header className="grid shrink-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,356px)] lg:items-end">
        <div className="min-w-0">
          <h1
            className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]"
            id="wrong-answers-title"
          >
            {copy.title}
          </h1>

          <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
            {copy.description}
          </p>
        </div>

        <WrongAnswerControls
          copy={copy}
          filters={filters}
          onChange={updateFilter}
        />
      </header>

      <div className="mt-5 min-h-[420px] flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        {isLoading ? (
          <p
            className="py-16 text-center text-sm text-slate-500"
            role="status"
          >
            {copy.loadingMessage}
          </p>
        ) : loadError !== null ? (
          <p
            className="py-16 text-center text-sm text-red-600"
            role="alert"
          >
            {loadError || copy.errorMessage}
          </p>
        ) : contentItems.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {contentItems.map((item) => (
                <WrongAnswerCard
                  actionLabel={copy.startAction}
                  badgeLabel={
                    copy.difficulties[item.difficulty] ?? item.difficulty
                  }
                  categoryLabel={getCategoryLabel(
                    item.categoryName,
                    copy,
                  )}
                  description={getWrongAnswerDescription(item)}
                  key={item.wrongId}
                  title={item.text}
                  to={`/learning/practice/${item.contentId}`}
                />
              ))}
            </div>

            {loadMoreError !== null ? (
              <div className="mt-4 flex flex-col items-center gap-2">
                <p className="text-sm text-red-600" role="alert">
                  {loadMoreError || copy.loadMore.errorMessage}
                </p>
                <button
                  className="min-h-10 rounded-lg bg-blue-50 px-5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  onClick={handleLoadMore}
                  type="button"
                >
                  {copy.loadMore.retryAction}
                </button>
              </div>
            ) : pageInfo.hasNext ? (
              <button
                aria-label={copy.loadMore.ariaLabel(
                  contentItems.length,
                  pageInfo.totalElements,
                )}
                aria-live="polite"
                className="mx-auto mt-4 flex min-h-10 items-center justify-center rounded-lg bg-blue-50 px-6 text-sm font-semibold text-blue-600 transition hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:text-blue-400"
                disabled={isLoadingMore}
                onClick={handleLoadMore}
                type="button"
              >
                {isLoadingMore
                  ? copy.loadMore.loading
                  : copy.loadMore.action}
              </button>
            ) : null}
          </>
        ) : (
          <p
            className="py-16 text-center text-sm text-slate-500"
            role="status"
          >
            {copy.emptyMessage}
          </p>
        )}
      </div>
    </section>
  )
}

export default WrongAnswers
