const SUMMARY_ITEMS = [
  {
    key: 'totalCount',
    labelKey: 'total',
    className: 'bg-blue-50 text-blue-600',
  },
  {
    key: 'wordCount',
    labelKey: 'word',
    className: 'bg-emerald-50 text-emerald-600',
  },
  {
    key: 'sentenceCount',
    labelKey: 'sentence',
    className: 'bg-orange-50 text-orange-500',
  },
  {
    key: 'solvedCount',
    labelKey: 'solved',
    className: 'bg-violet-50 text-violet-600',
  },
]

function WrongAnswerSummary({ copy, errorMessage, isLoading, summary }) {
  return (
    <section
      aria-labelledby="wrong-answer-summary-title"
      className="rounded-2xl border border-slate-200 bg-white p-5"
    >
      <h2
        className="text-lg font-bold text-slate-950"
        id="wrong-answer-summary-title"
      >
        {copy.title}
      </h2>

      {isLoading ? (
        <p
          className="grid min-h-24 place-items-center text-sm text-slate-500"
          role="status"
        >
          {copy.loadingMessage}
        </p>
      ) : errorMessage !== null ? (
        <p
          className="grid min-h-24 place-items-center text-center text-sm text-red-600"
          role="alert"
        >
          {errorMessage || copy.errorMessage}
        </p>
      ) : (
        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SUMMARY_ITEMS.map((item) => (
            <div
              className={`min-w-0 rounded-xl px-2 py-4 text-center ${item.className}`}
              key={item.key}
            >
              <dt className="whitespace-nowrap text-xs font-semibold text-slate-700">
                {copy.items[item.labelKey]}
              </dt>
              <dd className="mt-1 text-2xl font-bold">
                {summary[item.key]}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}

export default WrongAnswerSummary
