import { LuSquare } from 'react-icons/lu'
import DetailItem from './DetailItem.jsx'

function RecordingModal({ copy, content, cameraPreviewRef, handleStopRecording }) {
  return (
        <div
          aria-labelledby="recording-modal-title"
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4"
          role="dialog"
        >
          <div className="max-h-[90vh] w-full min-w-0 max-w-xl overflow-y-auto rounded-xl bg-white p-5 shadow-xl">
            <h2 className="text-center text-base font-bold text-blue-600" id="recording-modal-title">
              {copy.recording}
            </h2>
            <video
              aria-label={copy.webcamPreview}
              autoPlay
              className="mt-3 aspect-video w-full rounded-lg bg-slate-950 object-cover"
              muted
              playsInline
              ref={cameraPreviewRef}
            />
            <dl className="mt-3 grid gap-2">
              <DetailItem label={copy.koreanPronunciation} value={content.standardPronunciationText || content.text} />
              <DetailItem label={copy.nativePronunciation} value={content.nativePronunciation} />
            </dl>
            <button
              autoFocus
              className="mx-auto mt-4 flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              onClick={handleStopRecording}
              type="button"
            >
              <LuSquare aria-hidden />
              {copy.stopRecording}
            </button>
          </div>
        </div>
  )
}

export default RecordingModal
