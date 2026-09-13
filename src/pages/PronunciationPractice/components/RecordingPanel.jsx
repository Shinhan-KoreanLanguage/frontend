import { LuLoaderCircle, LuMic } from 'react-icons/lu'

function RecordingPanel({ copy, content, isAnalyzing, recordingError, handleStartRecording, onClearRecordingError }) {
  return (
<div className="flex min-h-[300px] flex-col items-center justify-center rounded-lg bg-blue-50/60 p-5 text-center">
            <p className="text-xs font-semibold text-blue-600">{content.categoryName}</p>
            <h2 className="mt-4 break-keep text-4xl font-bold text-slate-950">
              {content.text}
            </h2>
            {content.standardPronunciationText && (
              <p className="mt-3 text-base font-medium text-slate-500">
                {content.standardPronunciationText}
              </p>
            )}

            <button
              className="mt-7 inline-flex size-20 items-center justify-center rounded-full border-[7px] border-blue-100 bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              disabled={isAnalyzing}
              onClick={handleStartRecording}
              type="button"
            >
              {isAnalyzing ? (
                <LuLoaderCircle aria-hidden className="animate-spin" size={32} />
              ) : (
                <LuMic aria-hidden size={34} />
              )}
              <span className="sr-only">
                {isAnalyzing ? copy.analyzing : copy.startRecording}
              </span>
            </button>
            <p className="mt-3 text-sm font-semibold text-blue-700">
              {isAnalyzing ? copy.analyzing : copy.startRecording}
            </p>

            {recordingError && (
              <div className="mt-5 text-center" role="alert">
                <p className="text-sm text-red-600">{recordingError}</p>
                <button
                  className="mt-2 text-sm font-semibold text-blue-600 underline-offset-4 hover:underline"
                  onClick={onClearRecordingError}
                  type="button"
                >
                  {copy.retryAnalysis}
                </button>
              </div>
            )}
          </div>
  )
}

export default RecordingPanel
