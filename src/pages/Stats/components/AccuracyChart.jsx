import {
  Area,
  AreaChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts'

const CHART_COLOR = '#2476f3'

function getRateDomain(data) {
  const rates = data
    .filter(({ rate }) => rate !== null)
    .map(({ rate }) => rate)
    .filter((rate) => Number.isFinite(rate))

  if (!rates.length) {
    return [0, 100]
  }

  const minimum = Math.max(
    0,
    Math.floor((Math.min(...rates) - 10) / 10) * 10,
  )
  const maximum = Math.min(
    100,
    Math.ceil((Math.max(...rates) + 10) / 10) * 10,
  )

  return minimum === maximum
    ? [Math.max(0, minimum - 10), Math.min(100, maximum + 10)]
    : [minimum, maximum]
}

function normalizeChartData(data) {
  return data
    .filter(
      (item) =>
        item &&
        typeof item.label === 'string' &&
        (item.rate === null || Number.isFinite(Number(item.rate))),
    )
    .map((item) => ({
      ...item,
      rate: item.rate === null ? null : Number(item.rate),
    }))
}

function AccuracyChart({ copy, data = [], error = false }) {
  const chartData = normalizeChartData(data)
  const hasAccuracyRecord = chartData.some(({ rate }) => rate !== null)

  if (error) {
    return (
      <article className="stats__panel stats__accuracy">
        <h2>{copy.title}</h2>
        <p className="stats__state stats__state--error" role="alert">
          {error?.message || copy.errorMessage}
        </p>
      </article>
    )
  }

  if (!chartData.length || !hasAccuracyRecord) {
    return (
      <article className="stats__panel stats__accuracy">
        <h2>{copy.title}</h2>
        <p className="stats__state">{copy.emptyMessage}</p>
      </article>
    )
  }

  return (
    <article className="stats__panel stats__accuracy">
      <h2>{copy.title}</h2>

      <div
        aria-label={copy.chartAriaLabel}
        className="stats__accuracy-chart"
        role="img"
      >
        <ResponsiveContainer height="100%" width="100%">
          <AreaChart
            accessibilityLayer={false}
            data={chartData}
            margin={{ bottom: 6, left: 0, right: 15, top: 28 }}
          >
            <defs>
              <linearGradient
                id="accuracy-gradient"
                x1="0"
                x2="0"
                y1="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={CHART_COLOR}
                  stopOpacity={0.12}
                />
                <stop
                  offset="100%"
                  stopColor={CHART_COLOR}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#e7eaf0" vertical={false} />
            <XAxis
              axisLine={false}
              dataKey="label"
              padding={{ left: 8, right: 8 }}
              tick={{ fill: '#7a8495', fontSize: 11 }}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              domain={getRateDomain(chartData)}
              tick={{ fill: '#7a8495', fontSize: 11 }}
              tickLine={false}
              width={28}
            />
            <Area
              dataKey="rate"
              dot={{ fill: CHART_COLOR, r: 5, strokeWidth: 0 }}
              fill="url(#accuracy-gradient)"
              isAnimationActive={false}
              stroke={CHART_COLOR}
              strokeWidth={3}
              type="linear"
            >
              <LabelList
                className="stats__chart-rate"
                dataKey="rate"
                formatter={(rate) => (rate === null ? '' : `${rate}%`)}
                position="top"
              />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  )
}

export default AccuracyChart
