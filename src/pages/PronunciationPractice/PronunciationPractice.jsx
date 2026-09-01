import { useEffect, useRef, useState } from 'react'
import {
  LuArrowLeft,
  LuLoaderCircle,
  LuMic,
  LuRotateCcw,
  LuSquare,
} from 'react-icons/lu'
import { useNavigate, useOutletContext, useParams } from 'react-router'
import { getLearningContent } from '@/api/learningApi.js'
import {
  createPronunciationAttempt,
  getPronunciationAttempt,
} from '@/api/pronunciationApi.js'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { pronunciationTranslations } from '@/localization/pronunciationTranslations.js'

const FEEDBACK_SECTIONS = [
  { type: 'ACCURACY', copyKey: 'accuracy' },
  { type: 'INTONATION', copyKey: 'intonation' },
  { type: 'LENGTH', copyKey: 'duration' },
]

const SCORE_SECTIONS = [
  { key: 'voiceScore', copyKey: 'voiceScore' },
  { key: 'pitchScore', copyKey: 'pitchScore' },
  { key: 'lipScore', copyKey: 'lipScore' },
]

function getRecordingMimeType() {
  const supportedTypes = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ]

  return supportedTypes.find((type) => MediaRecorder.isTypeSupported(type)) ?? ''
}

function getVideoMimeType() {
  return ['video/webm;codecs=vp8,opus', 'video/webm'].find((type) =>
    MediaRecorder.isTypeSupported(type),
  ) ?? ''
}

function getAudioExtension(mimeType) {
  if (mimeType.includes('mp4')) return 'm4a'
  if (mimeType.includes('ogg')) return 'ogg'
  return 'webm'
}

function stopMediaStream(stream) {
  stream?.getTracks().forEach((track) => track.stop())
}

function DetailItem({ label, value }) {
  if (!value) return null

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <dt className="text-xs font-semibold text-slate-500">{label}</dt>
      <dd className="mt-1.5 whitespace-pre-wrap text-sm font-medium leading-6 text-slate-900">
        {value}
      </dd>
    </div>
  )
}

function AudioWaveform({ label, url }) {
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
        setPeaks(nextPeaks)
      } catch (error) {
        if (!(error instanceof Error && error.name === 'AbortError')) setPeaks([])
      }
    }

    loadWaveform()
    return () => {
      controller.abort()
      audioContext?.close()
    }
  }, [url])

  return (
    <div className="rounded-md bg-white/75 p-2">
      {peaks.length > 0 ? (
        <svg aria-label={label} className="h-12 w-full" preserveAspectRatio="none" role="img" viewBox="0 0 720 48">
          {peaks.map((peak, index) => {
            const height = Math.max(2, peak * 44)
            return <rect fill="currentColor" height={height} key={index} rx="2" width="5" x={index * 10} y={(48 - height) / 2} />
          })}
        </svg>
      ) : (
        <div aria-label={label} className="h-12 rounded bg-slate-50" role="img" />
      )}
      {url && <audio aria-label={label} className="mt-1 h-8 w-full" controls preload="metadata" src={url} />}
    </div>
  )
}

function getFeedbackLevelClass(level) {
  if (level === 'GOOD') return 'bg-emerald-50 text-emerald-700'
  if (level === 'WEAK') return 'bg-red-50 text-red-700'
  return 'bg-amber-50 text-amber-700'
}

function createPitchPath(points, bounds) {
  const { maxPitch, maxTime, minPitch, minTime } = bounds
  const timeRange = maxTime - minTime || 1
  const pitchRange = maxPitch - minPitch || 1

  return points
    .map(({ pitch, time }, index) => {
      const x = ((time - minTime) / timeRange) * 600
      const y = 160 - ((pitch - minPitch) / pitchRange) * 140
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`
    })
    .join(' ')
}

function PitchComparisonChart({ copy, highlights, nativePoints, userPoints }) {
  const allPoints = [...nativePoints, ...userPoints]
  if (allPoints.length === 0) {
    return (
      <section className="rounded-lg border border-slate-200 p-4">
        <h3 className="text-base font-bold text-slate-950">{copy.pitchComparison}</h3>
        <p className="mt-4 rounded-md bg-slate-50 py-10 text-center text-sm text-slate-500">{copy.pitchDataUnavailable}</p>
      </section>
    )
  }

  const times = allPoints.map(({ time }) => time)
  const pitches = allPoints.map(({ pitch }) => pitch)
  const bounds = {
    maxPitch: Math.max(...pitches),
    maxTime: Math.max(...times),
    minPitch: Math.min(...pitches),
    minTime: Math.min(...times),
  }
  const timeRange = bounds.maxTime - bounds.minTime || 1

  return (
    <section className="rounded-lg border border-slate-200 p-4" aria-labelledby="pitch-chart-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-bold text-slate-950" id="pitch-chart-title">
          {copy.pitchComparison}
        </h3>
        <div className="flex gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2 rounded-full bg-blue-500" />
            {copy.nativePitch}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2 rounded-full bg-emerald-500" />
            {copy.userPitch}
          </span>
        </div>
      </div>

      <div className="mt-3 overflow-hidden rounded-md bg-slate-50 p-2">
        <svg
          aria-label={copy.pitchComparison}
          className="h-36 w-full"
          preserveAspectRatio="none"
          role="img"
          viewBox="0 0 600 180"
        >
          {highlights.map(({ end, start }, index) => {
            const x = ((start - bounds.minTime) / timeRange) * 600
            const width = ((end - start) / timeRange) * 600
            return (
              <rect
                fill="#fee2e2"
                key={`${start}-${end}-${index}`}
                opacity="0.7"
                width={Math.max(width, 2)}
                x={x}
                y="0"
                height="180"
              />
            )
          })}
          {[40, 80, 120, 160].map((y) => (
            <line key={y} stroke="#e2e8f0" strokeWidth="1" x1="0" x2="600" y1={y} y2={y} />
          ))}
          {nativePoints.length > 0 && (
            <path
              d={createPitchPath(nativePoints, bounds)}
              fill="none"
              stroke="#3b82f6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          )}
          {userPoints.length > 0 && (
            <path
              d={createPitchPath(userPoints, bounds)}
              fill="none"
              stroke="#10b981"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      </div>
      {(nativePoints.length === 0 || userPoints.length === 0) && (
        <p className="mt-2 text-xs text-amber-700">
          {nativePoints.length === 0 ? copy.nativePitchUnavailable : copy.userPitchUnavailable}
        </p>
      )}
    </section>
  )
}

function PronunciationPractice() {
  const [content, setContent] = useState(null)
  const [contentError, setContentError] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [recordingError, setRecordingError] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isContentLoading, setIsContentLoading] = useState(true)
  const [isRecording, setIsRecording] = useState(false)
  const analysisControllerRef = useRef(null)
  const audioChunksRef = useRef([])
  const cameraPreviewRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const mediaStreamRef = useRef(null)
  const recordingStartTimeRef = useRef(0)
  const videoChunksRef = useRef([])
  const videoRecorderRef = useRef(null)
  const isUnmountedRef = useRef(false)
  const { contentId } = useParams()
  const navigate = useNavigate()
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy =
    pronunciationTranslations[language] ??
    pronunciationTranslations[DEFAULT_LANGUAGE]
  const numericContentId = Number(contentId)

  useEffect(() => {
    const controller = new AbortController()

    async function loadContent() {
      if (!Number.isInteger(numericContentId) || numericContentId <= 0) {
        setContentError(copy.invalidContent)
        setIsContentLoading(false)
        return
      }

      setIsContentLoading(true)
      setContentError('')

      try {
        const nextContent = await getLearningContent(numericContentId, {
          signal: controller.signal,
        })
        setContent(nextContent)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
        setContentError(error instanceof Error ? error.message : copy.loadError)
      } finally {
        if (!controller.signal.aborted) setIsContentLoading(false)
      }
    }

    loadContent()
    return () => controller.abort()
  }, [copy.invalidContent, copy.loadError, numericContentId])

  useEffect(() => {
    isUnmountedRef.current = false

    return () => {
      isUnmountedRef.current = true
      analysisControllerRef.current?.abort()

      const recorder = mediaRecorderRef.current
      if (recorder && recorder.state !== 'inactive') {
        recorder.onstop = null
        recorder.stop()
      }

      const videoRecorder = videoRecorderRef.current
      if (videoRecorder && videoRecorder.state !== 'inactive') {
        videoRecorder.onstop = null
        videoRecorder.stop()
      }

      stopMediaStream(mediaStreamRef.current)
    }
  }, [])

  useEffect(() => {
    const preview = cameraPreviewRef.current
    if (!isRecording || !preview || !mediaStreamRef.current) return undefined

    preview.srcObject = mediaStreamRef.current
    preview.play().catch(() => {})
    return () => {
      preview.srcObject = null
    }
  }, [isRecording])

  const handleBack = () => navigate(-1)

  const handleAnalyzeRecording = async (audioFile, durationMs, videoFile) => {
    const controller = new AbortController()
    analysisControllerRef.current = controller
    setIsAnalyzing(true)
    setRecordingError('')

    try {
      const attemptId = await createPronunciationAttempt(
        content.contentId,
        { audio: audioFile, durationMs, video: videoFile },
        { signal: controller.signal },
      )
      const nextFeedback = await getPronunciationAttempt(attemptId, {
        signal: controller.signal,
      })

      if (!isUnmountedRef.current) setFeedback(nextFeedback)
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      if (!isUnmountedRef.current) {
        setRecordingError(
          error instanceof Error ? error.message : copy.recordingError,
        )
      }
    } finally {
      if (!isUnmountedRef.current && !controller.signal.aborted) {
        setIsAnalyzing(false)
      }
    }
  }

  const handleStartRecording = async () => {
    if (
      isRecording ||
      isAnalyzing ||
      !content ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        setRecordingError(copy.microphoneUnsupported)
      }
      return
    }

    setRecordingError('')
    setFeedback(null)

    let stream = null

    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true })
      mediaStreamRef.current = stream
      const mimeType = getRecordingMimeType()
      const videoMimeType = getVideoMimeType()
      const audioStream = new MediaStream(stream.getAudioTracks())
      const recorder = mimeType
        ? new MediaRecorder(audioStream, { mimeType })
        : new MediaRecorder(audioStream)
      const videoRecorder = videoMimeType
        ? new MediaRecorder(stream, { mimeType: videoMimeType })
        : new MediaRecorder(stream)

      audioChunksRef.current = []
      videoChunksRef.current = []
      mediaRecorderRef.current = recorder
      videoRecorderRef.current = videoRecorder
      let audioFile = null
      let videoFile = null
      let audioStopped = false
      let videoStopped = false
      let durationMs = 0

      const finishRecording = () => {
        if (!audioStopped || !videoStopped) return
        stopMediaStream(stream)
        mediaStreamRef.current = null
        setIsRecording(false)
        if (isUnmountedRef.current || !audioFile) return
        handleAnalyzeRecording(audioFile, durationMs, videoFile)
      }

      recorder.ondataavailable = ({ data }) => {
        if (data.size > 0) audioChunksRef.current.push(data)
      }

      recorder.onerror = () => {
        recorder.onstop = null
        videoRecorder.onstop = null
        stopMediaStream(stream)
        setIsRecording(false)
        setRecordingError(copy.recordingError)
      }

      videoRecorder.ondataavailable = ({ data }) => {
        if (data.size > 0) videoChunksRef.current.push(data)
      }

      videoRecorder.onerror = recorder.onerror

      recorder.onstop = () => {
        durationMs = Math.max(
          1,
          Math.round(performance.now() - recordingStartTimeRef.current),
        )

        const audioBlob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        })

        if (audioBlob.size === 0) {
          setRecordingError(copy.emptyRecording)
          audioStopped = true
          if (videoRecorder.state !== 'inactive') videoRecorder.stop()
          finishRecording()
          return
        }

        audioFile = new File(
          [audioBlob],
          `pronunciation-${Date.now()}.${getAudioExtension(audioBlob.type)}`,
          { type: audioBlob.type },
        )
        audioStopped = true
        if (videoRecorder.state !== 'inactive') videoRecorder.stop()
        finishRecording()
      }

      videoRecorder.onstop = () => {
        const videoBlob = new Blob(videoChunksRef.current, {
          type: videoRecorder.mimeType || 'video/webm',
        })
        if (videoBlob.size > 0) {
          videoFile = new File(
            [videoBlob],
            `pronunciation-${Date.now()}.webm`,
            { type: videoBlob.type },
          )
        }
        videoStopped = true
        finishRecording()
      }

      recordingStartTimeRef.current = performance.now()
      recorder.start()
      videoRecorder.start()
      setIsRecording(true)
    } catch (error) {
      stopMediaStream(stream)
      mediaStreamRef.current = null
      const isPermissionDenied =
        error instanceof DOMException &&
        (error.name === 'NotAllowedError' || error.name === 'SecurityError')

      setRecordingError(
        isPermissionDenied ? copy.microphoneDenied : copy.recordingError,
      )
    }
  }

  const handleStopRecording = () => {
    const recorder = mediaRecorderRef.current
    if (recorder?.state === 'recording') recorder.stop()
  }

  const handleRetry = () => {
    analysisControllerRef.current?.abort()
    setFeedback(null)
    setRecordingError('')
    setIsAnalyzing(false)
  }

  if (isContentLoading) {
    return (
      <section className="grid h-full place-items-center" role="status">
        <div className="flex items-center gap-3 text-slate-500">
          <LuLoaderCircle aria-hidden className="animate-spin" size={22} />
          <span>{copy.loadingContent}</span>
        </div>
      </section>
    )
  }

  if (contentError || !content) {
    return (
      <section className="grid h-full place-items-center text-center">
        <div>
          <p className="text-sm font-medium text-red-600" role="alert">
            {contentError || copy.loadError}
          </p>
          <button
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            onClick={handleBack}
            type="button"
          >
            <LuArrowLeft aria-hidden />
            {copy.back}
          </button>
        </div>
      </section>
    )
  }

  if (feedback) {
    const availableScores = SCORE_SECTIONS.filter(
      ({ key }) => Number.isFinite(feedback[key]),
    )

    return (
      <section aria-labelledby="feedback-title" className="mx-auto flex h-full min-h-0 w-full max-w-[1440px] flex-col pt-2">
        <header className="shrink-0">
          <h1 className="text-2xl font-bold text-slate-950 sm:text-[28px]" id="feedback-title">
            {copy.feedbackTitle}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
            {copy.feedbackDescription}
          </p>
        </header>

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4">
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(190px,0.65fr)_minmax(0,1fr)]">
            <section className="rounded-lg border border-slate-200 p-4" aria-label={copy.recordingComparison}>
              <div className="space-y-3">
                <div className="rounded-md bg-blue-50 p-3">
                  <p className="text-xs font-semibold text-blue-700">{copy.referenceAudio}</p>
                  <div className="mt-2 text-blue-500"><AudioWaveform label={copy.referenceAudio} url={feedback.answerAudioUrl} /></div>
                </div>
                <div className="rounded-md bg-emerald-50 p-3">
                  <p className="text-xs font-semibold text-emerald-700">{copy.userAudio}</p>
                  <div className="mt-2 text-emerald-500"><AudioWaveform label={copy.userAudio} url={feedback.userAudioUrl} /></div>
                </div>
              </div>

              <div className="mt-3 rounded-md bg-slate-50 p-3 text-xs">
                <p><span className="font-semibold text-slate-500">{copy.targetText}</span><span className="ml-2 text-slate-900">{feedback.text || content.text}</span></p>
                {feedback.recognizedText && <p className="mt-1.5"><span className="font-semibold text-slate-500">{copy.recognizedText}</span><span className="ml-2 text-slate-900">{feedback.recognizedText}</span></p>}
              </div>

              {Array.isArray(feedback.syllableScores) && feedback.syllableScores.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2" aria-label={copy.syllableAnalysis}>
                  {feedback.syllableScores.map((item, index) => (
                    <div className={`min-w-12 rounded-md border px-2 py-1 text-center ${item.isWeak ? 'border-red-200 bg-red-50' : 'border-slate-200 bg-white'}`} key={`${item.syllable}-${item.startTime}-${index}`}>
                      <p className="text-sm font-bold text-slate-950">{item.syllable}</p>
                      <p className={`text-[11px] font-semibold ${item.isWeak ? 'text-red-600' : 'text-slate-500'}`}>{item.score}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="flex flex-col items-center justify-center rounded-lg border border-slate-200 p-4 text-center">
              <p className="text-sm font-semibold text-slate-500">{copy.overallScore}</p>
              <p className="mt-2 text-5xl font-bold text-emerald-600">{feedback.accuracy}<span className="ml-1 text-base">{Number.isFinite(feedback.accuracy) ? copy.points : ''}</span></p>
              <p className={`mt-3 rounded-full px-3 py-1 text-xs font-semibold ${feedback.isPassed ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                {feedback.isPassed ? copy.passed : copy.needsPractice}
              </p>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.max(0, Math.min(100, feedback.accuracy ?? 0))}%` }} />
              </div>
              {availableScores.length > 0 && <div className="mt-4 grid w-full gap-2">
              {availableScores.map(({ copyKey, key }) => (
                <div className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-xs" key={key}><span className="font-semibold text-slate-500">{copy[copyKey]}</span><span className="font-bold text-slate-900">{feedback[key]}</span></div>
              ))}
              </div>}
            </section>

            <section className="rounded-lg border border-slate-200 p-3" aria-label={copy.detailedFeedback}>
              <h2 className="px-1 text-sm font-bold text-slate-950">{copy.detailedFeedback}</h2>
              <div className="mt-2 grid gap-2">
              {FEEDBACK_SECTIONS.map(({ copyKey, type }) => {
                const item = feedback.feedbacks?.find((feedbackItem) => feedbackItem.type === type)
                if (!item) return null

                return (
                  <article className="rounded-md border border-slate-200 p-3" key={type}>
                    <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-bold text-slate-950">{copy[copyKey]}</h3><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${getFeedbackLevelClass(item.level)}`}>
                      {copy.feedbackLevels[item.level] ?? item.level}
                    </span></div>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{item.content}</p>
                  </article>
                )
              })}
              </div>
              {content.pronunciationGuide && (
                <div className="mt-2 rounded-md border border-blue-200 bg-blue-50 p-3">
                  <h3 className="text-xs font-bold text-blue-800">{copy.pronunciationGuide}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{content.pronunciationGuide}</p>
                </div>
              )}
              {feedback.syllableScores?.some((item) => item.isWeak) && (
                <div className="mt-2 rounded-md border border-slate-200 bg-slate-50 p-3">
                  <h3 className="text-xs font-bold text-slate-800">{copy.recommendedPractice}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {feedback.syllableScores.filter((item) => item.isWeak).map((item) => item.syllable).join(', ')}
                  </p>
                </div>
              )}
            </section>
          </div>

          <div className="mt-3"><PitchComparisonChart copy={copy} highlights={feedback.pitchHighlightSegments} nativePoints={feedback.nativePitchData} userPoints={feedback.userPitchData} /></div>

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
          <button className="inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white opacity-50" disabled type="button">{copy.nextContent}</button>
          </div>
        </div>
      </section>
    )
  }

  const detailItems = [
    { label: copy.wordMeaning, value: content.meaning },
    { label: copy.nativePronunciation, value: content.nativePronunciation },
    { label: copy.exampleSentence, value: content.exampleSentence },
    { label: copy.pronunciationGuide, value: content.pronunciationGuide },
  ]

  return (
    <section aria-labelledby="practice-title" className="mx-auto flex h-full min-h-0 w-full max-w-[1440px] flex-col pt-2">
      <header className="shrink-0">
        <h1 className="text-2xl font-bold text-slate-950 sm:text-[28px]" id="practice-title">
          {copy.title}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
          {copy.description}
        </p>
      </header>

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-3">
          <section className="rounded-lg border border-slate-200 p-3" aria-labelledby="reference-media-title">
            <h3 className="text-sm font-bold text-slate-950" id="reference-media-title">{copy.referenceVideo}</h3>
            {content.answerVideoUrl ? (
              <video aria-label={copy.referenceVideo} className="mt-2 aspect-video w-full rounded-md bg-slate-100 object-cover" controls preload="metadata" src={content.answerVideoUrl} />
            ) : (
              <div className="mt-2 grid aspect-video w-full place-items-center rounded-md bg-slate-100 text-xs text-slate-400">{copy.mediaUnavailable}</div>
            )}
            <div className="mt-3 rounded-lg border border-slate-200 p-3">
              <p className="text-xs font-semibold text-slate-700">{copy.referenceAudio}</p>
              <div className="mt-2 text-blue-500"><AudioWaveform label={copy.referenceAudio} url={content.answerAudioUrl} /></div>
            </div>
          </section>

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
                  onClick={() => setRecordingError('')}
                  type="button"
                >
                  {copy.retryAnalysis}
                </button>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 p-3">
            <dl className="grid gap-2">
              {detailItems.slice(0, 3).map(({ label, value }) => <DetailItem key={label} label={label} value={value} />)}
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

      {isRecording && (
        <div
          aria-labelledby="recording-modal-title"
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4"
          role="dialog"
        >
          <div className="w-full max-w-xl rounded-xl bg-white p-5 shadow-xl">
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
      )}
    </section>
  )
}

export default PronunciationPractice
