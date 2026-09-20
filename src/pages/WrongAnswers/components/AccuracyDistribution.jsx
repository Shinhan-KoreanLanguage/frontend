const ACCURACY_RANGES = [
  {
    key: 'accuracy80Plus',
    labelKey: 'above80',
    color: '#42bc8c',
  },
  {
    key: 'accuracy60To79',
    labelKey: 'between60And79',
    color: '#2563eb',
  },
  {
    key: 'accuracy40To59',
    labelKey: 'between40And59',
    color: '#ff9f32',
  },
  {
    key: 'accuracyBelow40',
    labelKey: 'below40',
    color: '#ff625d',
  },
]

function getPercentage(count, totalCount) {
  if (!totalCount) {
    return 0
  }

  return Math.round((count / totalCount) * 100)
}

function createChartBackground(summary) {
  const totalCount = summary.totalCount

  if (!totalCount) {
    return '#e2e8f0'
  }

  let currentPercentage = 0

  const stops = ACCURACY_RANGES.map((range) => {
    const start = currentPercentage
    const percentage = (summary[range.key] / totalCount) * 100

    currentPercentage += percentage

    return `${range.color} ${start}% ${currentPercentage}%`
  })

  if (currentPercentage < 100) {
    stops.push(`#e2e8f0 ${currentPercentage}% 100%`)
  }

  return `conic-gradient(${stops.join(', ')})`
}

function AccuracyDistribution({ copy, summary }) {
  return (
    <section
      aria-labelledby="accuracy-distribution-title"
      className="rounded-2xl border border-slate-200 bg-white p-5"
    >
      <h2
        className="text-lg font-bold text-slate-950"
        id="accuracy-distribution-title"
      >
        {copy.title}
      </h2>

      <div
        aria-label={copy.chartAriaLabel}
        className="mx-auto mt-5 grid size-40 place-items-center rounded-full"
        role="img"
        style={{ background: createChartBackground(summary) }}
      >
        <div className="size-24 rounded-full bg-white" />
      </div>

      <ul className="mt-6 grid gap-3">
        {ACCURACY_RANGES.map((range) => (
          <li
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3"
            key={range.key}
          >
            <span
              aria-hidden="true"
              className="size-5 rounded-full"
              style={{ backgroundColor: range.color }}
            />
            <span className="text-sm font-medium text-slate-800">
              {copy.ranges[range.labelKey]}
            </span>
            <strong className="text-sm text-slate-950">
              {getPercentage(summary[range.key], summary.totalCount)}%
            </strong>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default AccuracyDistribution
