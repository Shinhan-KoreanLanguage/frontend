import NativePitchPreview from './NativePitchPreview.jsx'

function NativePronunciationCard({ copy, content, nativePitchPoints, nativePitchBounds }) {
  return (
<section className="rounded-lg border border-slate-200 p-3" aria-labelledby="reference-media-title">
            <h3 className="text-sm font-bold text-slate-950" id="reference-media-title">{copy.referenceVideo}</h3>
            {content.answerVideoUrl ? (
              <video aria-label={copy.referenceVideo} className="mt-2 aspect-video w-full rounded-md bg-slate-100 object-cover" controls preload="metadata" src={content.answerVideoUrl} />
            ) : (
              <div className="mt-2 grid aspect-video w-full place-items-center rounded-md bg-slate-100 text-xs text-slate-400">{copy.mediaUnavailable}</div>
            )}
            <NativePitchPreview key={content.contentId} copy={copy} nativePitchPoints={nativePitchPoints} bounds={nativePitchBounds} audioUrl={content.answerAudioUrl} />
          </section>
  )
}

export default NativePronunciationCard
