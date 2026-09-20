import { useEffect, useMemo, useRef, useState } from 'react'
import { LuArrowLeft, LuLoaderCircle } from 'react-icons/lu'
import {
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from 'react-router'
import { getLearningContent } from '@/api/learningApi.js'
import {
  createPronunciationAttempt,
  getPronunciationAttempt,
  isPitchPoint,
  parseJsonArray,
} from '@/api/pronunciationApi.js'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { pronunciationTranslations } from '@/localization/pronunciationTranslations.js'
import FeedbackLayout from './components/FeedbackLayout.jsx'
import PracticeLayout from './components/PracticeLayout.jsx'
import { getPitchBounds } from './components/pitchUtils.js'

function getRecordingMimeType() {
  const supportedTypes = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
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
  return 'webm'
}

function stopMediaStream(stream) {
  stream?.getTracks().forEach((track) => track.stop())
}

function PronunciationPractice() {
  const { contentId } = useParams()
  return <PronunciationPracticeSession key={contentId} />
}

function PronunciationPracticeSession() {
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
  const isRequestingMediaRef = useRef(false)
  const { contentId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy =
    pronunciationTranslations[language] ??
    pronunciationTranslations[DEFAULT_LANGUAGE]
  const numericContentId = Number(contentId)
  const reviewQueue = location.state?.wrongAnswerReview
  const reviewContentIds = Array.isArray(reviewQueue?.contentIds)
    ? reviewQueue.contentIds.filter(
        (id) => Number.isInteger(id) && id > 0,
      )
    : []
  const reviewIndex = Number.isInteger(reviewQueue?.index)
    ? reviewQueue.index
    : -1
  const hasNextReviewItem = reviewIndex >= 0 && reviewIndex < reviewContentIds.length - 1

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
        if (!controller.signal.aborted) setContent(nextContent)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
        if (!controller.signal.aborted) {
          setContentError(error instanceof Error ? error.message : copy.loadError)
        }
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
  const handleNext = () => {
    if (!hasNextReviewItem) return

    const nextIndex = reviewIndex + 1
    navigate(`/learning/practice/${reviewContentIds[nextIndex]}`, {
      state: {
        wrongAnswerReview: {
          contentIds: reviewContentIds,
          index: nextIndex,
        },
      },
    })
  }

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

      if (!isUnmountedRef.current && !controller.signal.aborted) setFeedback(nextFeedback)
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
      isRequestingMediaRef.current ||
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
    isRequestingMediaRef.current = true

    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true })
      if (isUnmountedRef.current) {
        stopMediaStream(stream)
        return
      }
      mediaStreamRef.current = stream
      const mimeType = getRecordingMimeType()
      if (!mimeType) {
        setRecordingError(copy.microphoneUnsupported)
        stopMediaStream(stream)
        mediaStreamRef.current = null
        return
      }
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
        if (isUnmountedRef.current) return
        setIsRecording(false)
        if (!audioFile) return
        handleAnalyzeRecording(audioFile, durationMs, videoFile)
      }

      recorder.ondataavailable = ({ data }) => {
        if (data.size > 0) audioChunksRef.current.push(data)
      }

      recorder.onerror = () => {
        recorder.onstop = null
        videoRecorder.onstop = null
        stopMediaStream(stream)
        if (isUnmountedRef.current) return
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
      if (isUnmountedRef.current) return
      const isPermissionDenied =
        error instanceof DOMException &&
        (error.name === 'NotAllowedError' || error.name === 'SecurityError')

      let permissionMessage = copy.mediaPermissionDenied
      if (isPermissionDenied && navigator.permissions?.query) {
        const [microphone, camera] = await Promise.all(
          ['microphone', 'camera'].map((name) =>
            navigator.permissions.query({ name }).catch(() => null),
          ),
        )
        if (microphone?.state === 'denied' && camera?.state !== 'denied') {
          permissionMessage = copy.microphoneDenied
        } else if (camera?.state === 'denied' && microphone?.state !== 'denied') {
          permissionMessage = copy.cameraDenied
        }
      }
      if (isUnmountedRef.current) return
      setRecordingError(isPermissionDenied ? permissionMessage : copy.recordingError)
    } finally {
      isRequestingMediaRef.current = false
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

  const nativePitchPoints = useMemo(() => (
    parseJsonArray(content?.nativePitchData, isPitchPoint)
      .sort((first, second) => first.time - second.time)
  ), [content?.nativePitchData])
  const nativePitchBounds = getPitchBounds(nativePitchPoints)
  const feedbackPitchBounds = getPitchBounds([
    ...(feedback?.nativePitchData ?? []),
    ...(feedback?.userPitchData ?? []),
  ])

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
    return (
      <FeedbackLayout
        copy={copy}
        content={content}
        feedback={feedback}
        pitchBounds={feedbackPitchBounds}
        handleBack={handleBack}
        handleNext={handleNext}
        handleRetry={handleRetry}
        hasNext={hasNextReviewItem}
      />
    )
  }

  return (
    <PracticeLayout
      copy={copy}
      content={content}
      nativePitchPoints={nativePitchPoints}
      nativePitchBounds={nativePitchBounds}
      isAnalyzing={isAnalyzing}
      recordingError={recordingError}
      isRecording={isRecording}
      cameraPreviewRef={cameraPreviewRef}
      handleStartRecording={handleStartRecording}
      handleStopRecording={handleStopRecording}
      onClearRecordingError={() => setRecordingError('')}
    />
  )
}

export default PronunciationPractice
