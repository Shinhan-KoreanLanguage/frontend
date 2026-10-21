import { FiChevronDown, FiSearch } from 'react-icons/fi'

const STATUS_OPTIONS = [
  { key: 'ALL', value: undefined },
  { key: 'UNSOLVED', value: false },
  { key: 'SOLVED', value: true },
]
const CATEGORY_OPTIONS = [
  { value: '', copyKey: 'all' },
  { value: '1', copyKey: 'word' },
  { value: '2', copyKey: 'sentence' },
  { value: '3', copyKey: 'kCulture' },
  { value: '4', copyKey: 'slang' },
  { value: '5', copyKey: 'travelConversation' },
]
const DIFFICULTY_OPTIONS = ['', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED']
const SORT_OPTIONS = [
  'lastAttemptedAt,desc',
  'wrongCount,desc',
  'lastAccuracy,asc',
]
function getStatusCount(summary, status) {
  if (!summary) return null
  if (status === 'SOLVED') return summary.solvedCount
  if (status === 'UNSOLVED') {
    return Math.max(summary.totalCount - summary.solvedCount, 0)
  }

  return summary.totalCount
}

function WrongAnswerControls({ copy, filters, onChange, summary }) {
  const handleSearch = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const keyword = String(formData.get('keyword') ?? '').trim()

    onChange('keyword', keyword)
  }

  return (
    <div className="mt-7 shrink-0">
      <div
        aria-label={copy.tabs.ariaLabel}
        className="grid min-h-12 w-full max-w-[450px] grid-cols-3 overflow-hidden rounded-xl border border-slate-200 bg-white"
      >
        {STATUS_OPTIONS.map((status) => {
          const isSelected = filters.solved === status.value
          const count = getStatusCount(summary, status.key)

          return (
            <button
              aria-pressed={isSelected}
              className={`min-w-0 px-3 py-3 transition focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                isSelected
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
              key={status.key}
              onClick={() => onChange('solved', status.value)}
              type="button"
            >
              <span className="text-base font-bold">
                {copy.tabs[status.key]}
                {count !== null ? ` (${count})` : ''}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-5 flex w-full flex-wrap gap-2.5 xl:max-w-[750px] xl:flex-nowrap">
        <label className="relative min-w-[150px] flex-[1_1_170px] sm:max-w-[170px]">
          <span className="sr-only">{copy.filters.categoryLabel}</span>
          <select
            className="h-11 w-full appearance-none rounded-xl border border-slate-300 bg-white py-0 pl-4 pr-10 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            onChange={(event) => onChange('categoryId', event.target.value)}
            value={filters.categoryId}
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {copy.filters.categories[option.copyKey]}
              </option>
            ))}
          </select>
          <FiChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
            size={18}
          />
        </label>

        <label className="relative min-w-[120px] flex-[1_1_130px] sm:max-w-[130px]">
          <span className="sr-only">{copy.filters.difficultyLabel}</span>
          <select
            className="h-11 w-full appearance-none rounded-xl border border-slate-300 bg-white py-0 pl-4 pr-10 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            onChange={(event) => onChange('difficulty', event.target.value)}
            value={filters.difficulty}
          >
            {DIFFICULTY_OPTIONS.map((difficulty) => (
              <option key={difficulty || 'ALL'} value={difficulty}>
                {difficulty
                  ? copy.difficulties[difficulty]
                  : copy.filters.allDifficulties}
              </option>
            ))}
          </select>
          <FiChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
            size={18}
          />
        </label>

        <label className="relative min-w-[170px] flex-[1_1_190px] sm:max-w-[190px]">
          <span className="sr-only">{copy.filters.sortLabel}</span>
          <select
            className="h-11 w-full appearance-none rounded-xl border border-slate-300 bg-white py-0 pl-4 pr-10 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            onChange={(event) => onChange('sort', event.target.value)}
            value={filters.sort}
          >
            {SORT_OPTIONS.map((sort) => (
              <option key={sort} value={sort}>
                {copy.filters.sortOptions[sort]}
              </option>
            ))}
          </select>
          <FiChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
            size={18}
          />
        </label>

        <form
          className="relative min-w-[200px] flex-[1_1_220px]"
          onSubmit={handleSearch}
        >
          <label className="sr-only" htmlFor="wrong-answer-search">
            {copy.search.label}
          </label>
          <input
            className="h-11 w-full rounded-xl border border-slate-300 bg-white py-0 pl-4 pr-12 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            defaultValue={filters.keyword}
            id="wrong-answer-search"
            name="keyword"
            placeholder={copy.search.placeholder}
            type="search"
          />
          <button
            aria-label={copy.search.action}
            className="absolute right-0.5 top-0.5 inline-flex size-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"
            type="submit"
          >
            <FiSearch aria-hidden="true" size={19} />
          </button>
        </form>
      </div>
    </div>
  )
}

export default WrongAnswerControls
