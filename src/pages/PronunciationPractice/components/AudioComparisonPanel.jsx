import AudioWaveform from './AudioWaveform.jsx'

function AudioComparisonPanel({ copy, feedback }) {
  return (
<section className="rounded-lg border border-slate-200 p-3" aria-label={copy.recordingComparison}>
              <div className="grid gap-2">
                <div className="rounded-md bg-blue-50 p-2.5">
                  <p className="text-xs font-semibold text-blue-700">{copy.referenceAudio}</p>
                  <div className="mt-1.5 text-blue-500"><AudioWaveform label={copy.referenceAudio} unavailableText={copy.audioUnavailable} url={feedback.answerAudioUrl} /></div>
                </div>
                <div className="rounded-md bg-emerald-50 p-2.5">
                  <p className="text-xs font-semibold text-emerald-700">{copy.userAudio}</p>
                  <div className="mt-1.5 text-emerald-500"><AudioWaveform label={copy.userAudio} unavailableText={copy.audioUnavailable} url={feedback.userAudioUrl} /></div>
                </div>
              </div>
                </section>
  )
}

export default AudioComparisonPanel
