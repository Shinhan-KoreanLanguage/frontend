import { LuLoaderCircle, LuMic, LuRotateCcw, LuSquare } from 'react-icons/lu'
import GamePageHeader from './GamePageHeader.jsx'
import GameResultModal from './GameResultModal.jsx'
import RecordingVisualizer from './RecordingVisualizer.jsx'

function GamePlay({ copy, currentWord, gameError, gameWords, isFinishing, isRecording, isSubmitting, mediaStream, onFinish, onNext, onRecord, onRetry, roundResult, timeLeft, wordIndex }) {
  return (
    <section className="mx-auto flex h-full w-full max-w-[1040px] flex-col">
      <GamePageHeader copy={copy} timeLeft={timeLeft} />
      <div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-5 text-center">
        <div className="w-full max-w-2xl">
          <p className="text-[11px] font-medium text-slate-400">{copy.question} {wordIndex + 1} / {gameWords.length}</p>
          <h2 className="mt-4 break-keep text-3xl font-bold text-slate-950">{currentWord?.text}</h2>
          <div className={`mx-auto mt-6 grid min-h-24 w-full max-w-2xl grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-2xl border px-5 py-4 text-left sm:grid-cols-[auto_minmax(140px,0.8fr)_minmax(180px,1.2fr)] sm:px-6 ${isRecording ? 'border-blue-300 bg-blue-50' : 'border-blue-200 bg-slate-50'}`}>
            <button aria-label={isRecording ? copy.stopRecording : copy.startRecording} className={`grid size-12 shrink-0 place-items-center rounded-full text-white ${isRecording ? 'bg-blue-600' : 'bg-slate-400'} disabled:opacity-60`} disabled={isSubmitting || isFinishing} onClick={onRecord} type="button">
              {isSubmitting ? <LuLoaderCircle aria-hidden className="animate-spin" size={20} /> : isRecording ? <LuSquare aria-hidden size={17} /> : <LuMic aria-hidden size={19} />}
            </button>
            <div className="min-w-0">
              <p className="text-sm font-bold text-blue-700">{isSubmitting ? copy.submitting : isRecording ? copy.recording : copy.startRecording}</p>
              <p className="mt-1 text-[11px] leading-4 text-slate-500">{isRecording ? copy.stopRecording : copy.startRecording}</p>
            </div>
            <RecordingVisualizer isRecording={isRecording} stream={mediaStream} />
          </div>
          {gameError && <p className="mt-3 text-xs text-red-600" role="alert">{gameError}</p>}
          <div className="mx-auto mt-7 grid max-w-2xl gap-2 sm:grid-cols-3">
            <button className="h-10 rounded-lg border border-slate-300 text-sm font-semibold text-slate-600 disabled:opacity-50" disabled={isRecording || isSubmitting || isFinishing} onClick={onNext} type="button">{copy.skip}</button>
            <button className="h-10 rounded-lg border border-slate-300 text-sm font-semibold text-slate-600 disabled:opacity-50" disabled={isRecording || isSubmitting || isFinishing} onClick={onRetry} type="button"><LuRotateCcw aria-hidden className="mr-2 inline" />{copy.retrySpeech}</button>
            <button className="h-10 rounded-lg border border-red-300 text-sm font-semibold text-red-600 disabled:opacity-50" disabled={isFinishing} onClick={onFinish} type="button">{isFinishing ? copy.finishing : copy.endGame}</button>
          </div>
        </div>
      </div>
      <GameResultModal copy={copy} onNext={onNext} roundResult={roundResult} />
    </section>
  )
}

export default GamePlay
