import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { FiRefreshCw } from 'react-icons/fi'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { wrongAnswerTranslations } from '@/localization/wrongAnswerTranslations.js'
import AccuracyDistribution from './components/AccuracyDistribution.jsx'
import WrongAnswerControls from './components/WrongAnswerControls.jsx'
import WrongAnswerSummary from './components/WrongAnswerSummary.jsx'
import WrongAnswerTable from './components/WrongAnswerTable.jsx'
import useWrongAnswerList from './hooks/useWrongAnswerList.js'
import useWrongAnswerSummary from './hooks/useWrongAnswerSummary.js'

const INITIAL_FILTERS = {
  tab: 'ALL',
  categoryId: '',
  difficulty: '',
  keyword: '',
  sort: 'lastAttemptedAt,desc',
}

function WrongAnswers() {
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy =
    wrongAnswerTranslations[language] ??
    wrongAnswerTranslations[DEFAULT_LANGUAGE]
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const { items, errorMessage, isLoading } = useWrongAnswerList()
  const {
    summary,
    errorMessage: summaryErrorMessage,
    isLoading: isSummaryLoading,
  } = useWrongAnswerSummary()

  const updateFilter = (key, value) => {
    setFilters((currentFilters) =>
      currentFilters[key] === value
        ? currentFilters
        : { ...currentFilters, [key]: value },
    )
  }

  return (
    <section
      aria-labelledby="wrong-answers-title"
      className="flex h-full min-h-0 w-full flex-col overflow-y-auto pt-3 sm:pt-4 xl:overflow-hidden"
    >
      <div className="grid min-h-0 flex-1 gap-x-6 gap-y-7 xl:grid-cols-[minmax(0,1fr)_295px] xl:grid-rows-[auto_minmax(0,1fr)]">
        <div className="min-w-0 xl:col-start-1 xl:row-start-1">
          <header className="shrink-0">
            <h1
              className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]"
              id="wrong-answers-title"
            >
              {copy.title}
            </h1>

            <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
              {copy.description}
            </p>
          </header>

          <WrongAnswerControls
            copy={copy}
            filters={filters}
            onChange={updateFilter}
          />
        </div>

        <div className="min-h-[360px] min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-start-1 xl:row-start-2 xl:min-h-0">
          {isLoading ? (
            <div
              className="grid h-full place-items-center text-sm text-slate-500"
              role="status"
            >
              {copy.loadingMessage}
            </div>
          ) : errorMessage !== null ? (
            <div
              className="grid h-full place-items-center px-6 text-center text-sm text-red-600"
              role="alert"
            >
              {errorMessage || copy.errorMessage}
            </div>
          ) : items.length === 0 ? (
            <div className="grid h-full place-items-center text-sm text-slate-500">
              {copy.emptyMessage}
            </div>
          ) : (
            <WrongAnswerTable
              copy={copy.table}
              items={items}
              language={language}
            />
          )}
        </div>

        <div className="min-w-0 xl:col-start-2 xl:row-start-1 xl:w-[350px] xl:max-w-none xl:justify-self-end xl:self-end">
          <WrongAnswerSummary
            copy={copy.summary}
            errorMessage={summaryErrorMessage}
            isLoading={isSummaryLoading}
            summary={summary}
          />
        </div>

        <aside className="flex min-h-[360px] min-w-0 flex-col gap-7 xl:col-start-2 xl:row-start-2 xl:min-h-0">
          <AccuracyDistribution
            copy={copy.accuracyDistribution}
            errorMessage={summaryErrorMessage}
            isLoading={isSummaryLoading}
            summary={summary}
          />
          <button
            className="mt-auto flex h-13 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-blue-600 text-base font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!summary || summary.totalCount === 0}
            type="button"
          >
            <FiRefreshCw aria-hidden="true" className="size-5" />
            {copy.reviewAll.action}
          </button>
        </aside>
      </div>
    </section>
  )
}

export default WrongAnswers
