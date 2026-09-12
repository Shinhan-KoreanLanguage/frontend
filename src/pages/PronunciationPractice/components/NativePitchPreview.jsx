import { useRef, useState } from 'react'
import { LuPause, LuPlay } from 'react-icons/lu'
import { createPitchPath } from './pitchUtils.js'

function NativePitchPreview({ copy, nativePitchPoints, bounds, audioUrl }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(null)
  const [playbackError, setPlaybackError] = useState(false)
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '--:--'
    const totalSeconds = Math.max(0, Math.floor(seconds))
    return `${String(Math.floor(totalSeconds / 60)).padStart(2, '0')}:${String(totalSeconds % 60).padStart(2, '0')}`
  }

  const handleTogglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      return
    }

    setPlaybackError(false)
    try {
      await audio.play()
    } catch {
      setPlaybackError(true)
    }
  }

  const handleDurationChange = (event) => {
    const nextDuration = event.currentTarget.duration
    setDuration(Number.isFinite(nextDuration) ? nextDuration : null)
  }

  return (
    <div className="mt-3 min-w-0 rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700">{copy.referenceWaveform}</p>
        <span className="text-[10px] font-medium tabular-nums text-slate-500">{formatTime(currentTime)}/{formatTime(duration)}</span>
      </div>
      <div className="mt-2 flex min-w-0 items-center gap-3 rounded-md bg-blue-50/50 px-3 py-2">
        <button aria-label={copy.referenceAudio} aria-pressed={isPlaying} className="grid size-11 shrink-0 place-items-center rounded-full bg-blue-500 text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" disabled={!audioUrl} onClick={handleTogglePlayback} type="button">
          {isPlaying ? <LuPause aria-hidden size={21} /> : <LuPlay aria-hidden className="ml-0.5" size={21} />}
        </button>
        <div className="min-w-0 flex-1 px-2">
      {nativePitchPoints.length > 0 ? (
        <svg aria-label={copy.nativePitch} className="h-16 w-full text-blue-500" preserveAspectRatio="none" role="img" viewBox="0 0 600 180">
          {nativePitchPoints.length === 1 ? (
            <circle cx="300" cy="90" fill="currentColor" r="4" />
          ) : (
            <path d={createPitchPath(nativePitchPoints, bounds)} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          )}
        </svg>
      ) : (
        <p className="grid min-h-16 place-items-center text-center text-xs text-slate-400">{copy.nativePitchUnavailable}</p>
      )}
        </div>
      </div>
      {audioUrl ? (
        <audio className="hidden" onDurationChange={handleDurationChange} onEnded={() => setIsPlaying(false)} onError={() => { setIsPlaying(false); setPlaybackError(true) }} onLoadedMetadata={handleDurationChange} onPause={() => setIsPlaying(false)} onPlay={() => setIsPlaying(true)} onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)} preload="metadata" ref={audioRef} src={audioUrl} />
      ) : (
        <p className="py-2 text-center text-xs text-slate-400">{copy.audioUnavailable}</p>
      )}
      {playbackError && <p className="mt-2 text-xs text-red-600" role="alert">{copy.audioPlaybackError}</p>}
    </div>
  )
}

export default NativePitchPreview
