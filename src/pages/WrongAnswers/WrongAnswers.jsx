import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { FiRefreshCw } from 'react-icons/fi'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { wrongAnswerTranslations } from '@/localization/wrongAnswerTranslations.js'
import AccuracyDistribution from './components/AccuracyDistribution.jsx'
import WrongAnswerControls from './components/WrongAnswerControls.jsx'
import WrongAnswerSummary from './components/WrongAnswerSummary.jsx'
import WrongAnswerTable from './components/WrongAnswerTable.jsx'
import {
  wrongAnswerMockItems,
  wrongAnswerMockSummary,
} from './data/wrongAnswerMockData.js'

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
      className="flex h-full min-h-0 w-full flex-col pt-3 sm:pt-4"
    >
      <div className="grid min-h-0 flex-1 gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(360px,1fr)]">
        <div className="flex min-w-0 flex-col">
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

          <div className="mt-5 min-h-[420px] flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <WrongAnswerTable
              copy={copy.table}
              items={wrongAnswerMockItems}
              language={language}
            />
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-6 xl:pt-[58px]">
          <WrongAnswerSummary
            copy={copy.summary}
            summary={wrongAnswerMockSummary}
          />
          <AccuracyDistribution
            copy={copy.accuracyDistribution}
            summary={wrongAnswerMockSummary}
          />
          <button
            className="flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-blue-600 text-base font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={wrongAnswerMockSummary.totalCount === 0}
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
