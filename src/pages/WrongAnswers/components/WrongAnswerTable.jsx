import { Link } from 'react-router'

const LANGUAGE_LOCALES = {
  KR: 'ko-KR',
  EN: 'en-US',
  JP: 'ja-JP',
  CN: 'zh-CN',
}

function formatDate(value, language) {
  if (!value) {
    return '-'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return '-'
  }

  return new Intl.DateTimeFormat(
    LANGUAGE_LOCALES[language] ?? LANGUAGE_LOCALES.KR,
    {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    },
  ).format(date)
}

function getAccuracyClassName(accuracy) {
  if (!Number.isFinite(accuracy)) {
    return 'text-slate-400'
  }

  if (accuracy >= 80) {
    return 'text-emerald-600'
  }

  if (accuracy >= 60) {
    return 'text-orange-500'
  }

  return 'text-red-500'
}

function formatAccuracy(accuracy) {
  return Number.isFinite(accuracy) ? `${accuracy}%` : '-'
}

function WrongAnswerTable({ copy, items, language }) {
  return (
    <div className="h-full overflow-auto">
      <table className="w-full min-w-[760px] table-fixed border-collapse">
        <caption className="sr-only">{copy.caption}</caption>

        <thead className="sticky top-0 z-10 bg-white">
          <tr className="border-b border-slate-200 text-left">
            <th
              className="w-[100px] px-4 py-4 text-sm font-semibold text-slate-600"
              scope="col"
            >
              {copy.columns.type}
            </th>
            <th
              className="px-4 py-4 text-sm font-semibold text-slate-600"
              scope="col"
            >
              {copy.columns.content}
            </th>
            <th
              className="w-[110px] px-4 py-4 text-center text-sm font-semibold text-slate-600"
              scope="col"
            >
              {copy.columns.wrongCount}
            </th>
            <th
              className="w-[100px] px-4 py-4 text-center text-sm font-semibold text-slate-600"
              scope="col"
            >
              {copy.columns.accuracy}
            </th>
            <th
              className="w-[130px] px-4 py-4 text-center text-sm font-semibold text-slate-600"
              scope="col"
            >
              {copy.columns.lastStudied}
            </th>
            <th className="w-[110px] px-4 py-4" scope="col">
              <span className="sr-only">{copy.columns.action}</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => {
            const isSentence = item.contentType === 'SENTENCE'

            return (
              <tr
                className="border-b border-slate-200 last:border-b-0"
                key={item.wrongId}
              >
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex min-w-12 justify-center rounded-md px-3 py-1.5 text-xs font-semibold ${
                      isSentence
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-blue-50 text-blue-600'
                    }`}
                  >
                    {isSentence ? copy.types.sentence : copy.types.word}
                  </span>
                </td>
                <td
                  className="truncate px-4 py-4 text-sm font-semibold text-slate-950"
                  title={item.text}
                >
                  {item.text}
                </td>
                <td className="px-4 py-4 text-center">
                  <span className="inline-flex rounded-md bg-red-50 px-3 py-1.5 text-xs font-bold text-red-500">
                    {copy.wrongCount(item.wrongCount)}
                  </span>
                </td>
                <td
                  className={`px-4 py-4 text-center text-sm font-bold ${getAccuracyClassName(
                    item.lastAccuracy,
                  )}`}
                >
                  {formatAccuracy(item.lastAccuracy)}
                </td>
                <td className="px-4 py-4 text-center text-sm text-slate-700">
                  {formatDate(item.lastAttemptedAt, language)}
                </td>
                <td className="px-4 py-4 text-right">
                  <Link
                    className="inline-flex min-h-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-bold text-blue-600 transition hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    to={`/learning/practice/${item.contentId}`}
                  >
                    {copy.action}
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default WrongAnswerTable
