import { useEffect, useState } from 'react'

function AudioWaveform({ label, unavailableText, url }) {
  const [peaks, setPeaks] = useState([])

  useEffect(() => {
    if (!url) return undefined

    const controller = new AbortController()
    let audioContext

    async function loadWaveform() {
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) return
        const audioBuffer = await response.arrayBuffer()
        if (controller.signal.aborted) return
        audioContext = new AudioContext()
        const decoded = await audioContext.decodeAudioData(audioBuffer)
        const samples = decoded.getChannelData(0)
        const barCount = 72
        const blockSize = Math.max(1, Math.floor(samples.length / barCount))
        const nextPeaks = Array.from({ length: barCount }, (_, index) => {
          let peak = 0
          const start = index * blockSize
          const end = Math.min(samples.length, start + blockSize)
          for (let sampleIndex = start; sampleIndex < end; sampleIndex += 1) {
            peak = Math.max(peak, Math.abs(samples[sampleIndex]))
          }
          return peak
        })
        if (!controller.signal.aborted) setPeaks(nextPeaks)
      } catch (error) {
        if (!controller.signal.aborted && !(error instanceof Error && error.name === 'AbortError')) setPeaks([])
      }
    }

    loadWaveform()
    return () => {
      controller.abort()
      audioContext?.close().catch(() => {})
    }
  }, [url])

  return (
    <div className="rounded-md bg-white/75 p-2">
      {peaks.length > 0 ? (
        <svg aria-label={label} className="h-10 w-full" preserveAspectRatio="none" role="img" viewBox="0 0 720 48">
          {peaks.map((peak, index) => {
            const height = Math.max(2, peak * 44)
            return <rect fill="currentColor" height={height} key={index} rx="2" width="5" x={index * 10} y={(48 - height) / 2} />
          })}
        </svg>
      ) : url ? null : <p className="py-2 text-center text-xs text-slate-400">{unavailableText}</p>}
      {url && <audio aria-label={label} className="mt-1 h-8 w-full" controls preload="metadata" src={url} />}
    </div>
  )
}

export default AudioWaveform
