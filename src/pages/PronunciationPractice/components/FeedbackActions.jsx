import { LuArrowLeft, LuRotateCcw } from 'react-icons/lu'

function FeedbackActions({ copy, handleBack, handleNext, handleRetry, hasNext }) {
  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-3">
      <button
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        onClick={handleBack}
        type="button"
      >
        <LuArrowLeft aria-hidden />
        {copy.back}
      </button>
      <button
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        onClick={handleRetry}
        type="button"
      >
        <LuRotateCcw aria-hidden />
        {copy.retry}
      </button>
      <button
        className="inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={!hasNext}
        onClick={handleNext}
        type="button"
      >
        {copy.nextContent}
      </button>
    </div>
  )
}

export default FeedbackActions
