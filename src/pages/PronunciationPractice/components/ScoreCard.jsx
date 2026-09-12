function ScoreCard({ copy, feedback }) {
  return (
<section className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-sm font-semibold text-slate-500">{copy.overallScore}</p>
              <p className="mt-2 text-5xl font-bold text-emerald-600">{feedback.accuracy}<span className="ml-1 text-base">{Number.isFinite(feedback.accuracy) ? copy.points : ''}</span></p>
              <p className={`mt-3 rounded-full px-3 py-1 text-xs font-semibold ${feedback.isPassed ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                {feedback.isPassed ? copy.passed : copy.needsPractice}
              </p>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.max(0, Math.min(100, feedback.accuracy ?? 0))}%` }} />
              </div>
                </section>
  )
}

export default ScoreCard
