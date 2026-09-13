import DetailItem from './DetailItem.jsx'
import NativePronunciationCard from './NativePronunciationCard.jsx'
import RecordingPanel from './RecordingPanel.jsx'
import RecordingModal from './RecordingModal.jsx'

function PracticeLayout({ copy, content, nativePitchPoints, nativePitchBounds, isAnalyzing, recordingError, isRecording, cameraPreviewRef, handleStartRecording, handleStopRecording, onClearRecordingError }) {
  const detailItems = [
    { label: copy.wordMeaning, value: content.meaning },
    { label: copy.nativePronunciation, value: content.nativePronunciation },
  ]

  return (
    <section aria-labelledby="practice-title" className="mx-auto flex h-full min-h-0 w-full max-w-[1128px] flex-col pt-1">
      <header className="shrink-0">
        <h1 className="text-2xl font-bold text-slate-950 sm:text-[28px]" id="practice-title">
          {copy.title}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
          {copy.description}
        </p>
      </header>

      <div className="mt-3 min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3">
        <div className="grid gap-3 lg:grid-cols-[1.05fr_0.9fr_0.85fr]">
          <NativePronunciationCard copy={copy} content={content} nativePitchPoints={nativePitchPoints} nativePitchBounds={nativePitchBounds} />

          <RecordingPanel copy={copy} content={content} isAnalyzing={isAnalyzing} recordingError={recordingError} handleStartRecording={handleStartRecording} onClearRecordingError={onClearRecordingError} />

          <div className="rounded-lg border border-slate-200 p-3">
            <dl className="grid gap-2">
              {detailItems.map(({ label, value }) => <DetailItem key={label} label={label} value={value} />)}
              <DetailItem label={copy.koreanPronunciation} value={content.standardPronunciationText} />
            </dl>
          </div>
        </div>

        {content.pronunciationGuide && (
          <div className="mt-3 flex items-start gap-3 rounded-lg border border-blue-300 bg-blue-50 px-4 py-3">
            <span aria-hidden className="mt-1 size-3 shrink-0 rounded-full bg-blue-600" />
            <p className="text-sm leading-6 text-slate-700"><strong className="mr-2 text-slate-950">{copy.pronunciationGuide}</strong>{content.pronunciationGuide}</p>
          </div>
        )}
      </div>

      {isRecording && <RecordingModal copy={copy} content={content} cameraPreviewRef={cameraPreviewRef} handleStopRecording={handleStopRecording} />}
    </section>
  )
}

export default PracticeLayout
