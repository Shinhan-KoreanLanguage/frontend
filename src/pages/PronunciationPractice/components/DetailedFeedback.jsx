const FEEDBACK_SECTIONS = [
  { type: 'ACCURACY', copyKey: 'accuracy' },
  { type: 'INTONATION', copyKey: 'intonation' },
  { type: 'LENGTH', copyKey: 'duration' },
]

function getFeedbackLevelClass(level) {
  if (level === 'GOOD') return 'bg-emerald-50 text-emerald-700'
  if (level === 'WEAK') return 'bg-red-50 text-red-700'
  return 'bg-amber-50 text-amber-700'
}

function DetailedFeedback({ copy, content, feedback }) {
  return (
<section className="h-fit rounded-lg border border-slate-200 p-3" aria-label={copy.detailedFeedback}>
              <h2 className="px-1 text-sm font-bold text-slate-950">{copy.detailedFeedback}</h2>
              <div className="mt-2 grid gap-2">
              {FEEDBACK_SECTIONS.map(({ copyKey, type }) => {
                const item = feedback.feedbacks?.find((feedbackItem) => feedbackItem.type === type)
                if (!item) return null

                return (
                  <article className="rounded-md border border-slate-200 p-3" key={type}>
                    <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-bold text-slate-950">{copy[copyKey]}</h3><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${getFeedbackLevelClass(item.level)}`}>
                      {copy.feedbackLevels[item.level] ?? item.level}
                    </span></div>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{item.content}</p>
                  </article>
                )
              })}
              </div>
              {content.pronunciationGuide && (
                <div className="mt-2 rounded-md border border-blue-200 bg-blue-50 p-3">
                  <h3 className="text-xs font-bold text-blue-800">{copy.pronunciationGuide}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{content.pronunciationGuide}</p>
                </div>
              )}
              {feedback.syllableScores?.some((item) => item.isWeak) && (
                <div className="mt-2 rounded-md border border-slate-200 bg-slate-50 p-3">
                  <h3 className="text-xs font-bold text-slate-800">{copy.recommendedPractice}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {feedback.syllableScores.filter((item) => item.isWeak).map((item) => item.syllable).join(', ')}
                  </p>
                </div>
              )}
            </section>
  )
}

export default DetailedFeedback
