import AudioComparisonPanel from './AudioComparisonPanel.jsx'
import ScoreCard from './ScoreCard.jsx'
import DetailedFeedback from './DetailedFeedback.jsx'
import FeedbackActions from './FeedbackActions.jsx'
import PitchComparisonChart from './PitchComparisonChart.jsx'

function FeedbackLayout({
  copy,
  content,
  feedback,
  pitchBounds,
  handleBack,
  handleNext,
  handleRetry,
  hasNext,
}) {
  return (
      <section aria-labelledby="feedback-title" className="flex h-full min-h-0 w-full flex-col bg-white pt-1">
        <header className="shrink-0">
          <h1 className="text-2xl font-bold text-slate-950 sm:text-[28px]" id="feedback-title">
            {copy.feedbackTitle}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
            {copy.feedbackDescription}
          </p>
        </header>

        <div className="mt-3 min-h-0 flex-1 overflow-y-auto">
          <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,2.35fr)_minmax(280px,0.8fr)]">
            <div className="min-w-0 space-y-3">
              <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(190px,0.65fr)]">
                <AudioComparisonPanel copy={copy} feedback={feedback} />

                <ScoreCard copy={copy} feedback={feedback} />
              </div>

              <PitchComparisonChart copy={copy} highlights={feedback.pitchHighlightSegments} nativePoints={feedback.nativePitchData} userPoints={feedback.userPitchData} bounds={pitchBounds} />
            </div>

            <DetailedFeedback copy={copy} content={content} feedback={feedback} />
          </div>

          <FeedbackActions
            copy={copy}
            handleBack={handleBack}
            handleNext={handleNext}
            handleRetry={handleRetry}
            hasNext={hasNext}
          />
        </div>
      </section>
  )
}

export default FeedbackLayout
