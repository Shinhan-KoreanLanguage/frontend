import { useCallback, useEffect, useRef, useState } from 'react'
import { useOutletContext } from 'react-router'
import { finishGame, getMyRanking, getTopRankings, startGame, submitGameWord } from '@/api/gameApi.js'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { gameTranslations } from '@/localization/gameTranslations.js'
import GameFinalResult from './components/GameFinalResult.jsx'
import GameGuide from './components/GameGuide.jsx'
import GameLanding from './components/GameLanding.jsx'
import GamePlay from './components/GamePlay.jsx'

const GAME_CATEGORY_ID = 1
const GAME_DURATION_SECONDS = 60

function getAudioMimeType() {
  return ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find((type) => MediaRecorder.isTypeSupported(type)) ?? ''
}

function stopStream(stream) {
  stream?.getTracks().forEach((track) => track.stop())
}

function Game() {
  const { language = DEFAULT_LANGUAGE } = useOutletContext()
  const copy = gameTranslations[language] ?? gameTranslations[DEFAULT_LANGUAGE]
  const [view, setView] = useState('lobby')
  const [rankings, setRankings] = useState([])
  const [myRanking, setMyRanking] = useState(null)
  const [rankingError, setRankingError] = useState('')
  const [myRankingError, setMyRankingError] = useState('')
  const [isRankingsLoading, setIsRankingsLoading] = useState(true)
  const [reloadRankingsKey, setReloadRankingsKey] = useState(0)
  const [gameResultId, setGameResultId] = useState(null)
  const [gameWords, setGameWords] = useState([])
  const [wordIndex, setWordIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS)
  const [isStarting, setIsStarting] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [visualizerStream, setVisualizerStream] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFinishing, setIsFinishing] = useState(false)
  const [hasFinishError, setHasFinishError] = useState(false)
  const [roundResult, setRoundResult] = useState(null)
  const [finalResult, setFinalResult] = useState(null)
  const [gameError, setGameError] = useState('')
  const audioChunksRef = useRef([])
  const mediaRecorderRef = useRef(null)
  const mediaStreamRef = useRef(null)
  const submitControllerRef = useRef(null)
  const finishingRef = useRef(false)
  const gameResultIdRef = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    Promise.allSettled([getTopRankings({ signal: controller.signal }), getMyRanking({ signal: controller.signal })]).then(([topResult, myResult]) => {
      if (controller.signal.aborted) return
      if (topResult.status === 'fulfilled') setRankings(topResult.value)
      else setRankingError(topResult.reason instanceof Error ? topResult.reason.message : copy.rankingError)
      if (myResult.status === 'fulfilled') setMyRanking(myResult.value)
      else setMyRankingError(myResult.reason instanceof Error ? myResult.reason.message : copy.myRankingError)
      setIsRankingsLoading(false)
    })
    return () => controller.abort()
  }, [copy.myRankingError, copy.rankingError, reloadRankingsKey])

  useEffect(() => () => {
    submitControllerRef.current?.abort()
    const recorder = mediaRecorderRef.current
    if (recorder && recorder.state !== 'inactive') { recorder.onstop = null; recorder.stop() }
    stopStream(mediaStreamRef.current)
  }, [])

  const handleFinishGame = useCallback(async () => {
    const id = gameResultIdRef.current
    if (!id || finishingRef.current) return
    finishingRef.current = true
    setHasFinishError(false)
    setIsFinishing(true)
    setRoundResult(null)
    submitControllerRef.current?.abort()
    setIsSubmitting(false)
    const recorder = mediaRecorderRef.current
    if (recorder?.state === 'recording') { recorder.onstop = null; recorder.stop() }
    stopStream(mediaStreamRef.current)
    setVisualizerStream(null)
    setIsRecording(false)
    try {
      setFinalResult(await finishGame(id))
      setView('result')
    } catch (error) {
      setGameError(error instanceof Error ? error.message : copy.apiError)
      setHasFinishError(true)
    } finally {
      setIsFinishing(false)
      finishingRef.current = false
    }
  }, [copy.apiError])

  useEffect(() => {
    if (view !== 'playing' || isFinishing || hasFinishError) return undefined
    if (timeLeft <= 0) { handleFinishGame(); return undefined }
    const timerId = window.setTimeout(() => setTimeLeft((seconds) => seconds - 1), 1000)
    return () => window.clearTimeout(timerId)
  }, [handleFinishGame, hasFinishError, isFinishing, timeLeft, view])

  const handleStartGame = async () => {
    if (isStarting) return
    setIsStarting(true); setGameError('')
    try {
      const game = await startGame(GAME_CATEGORY_ID)
      if (game.words.length === 0) { setGameError(copy.noWords); return }
      setGameResultId(game.gameResultId); gameResultIdRef.current = game.gameResultId
      setGameWords(game.words); setWordIndex(0); setTimeLeft(GAME_DURATION_SECONDS)
      setFinalResult(null); setRoundResult(null); setHasFinishError(false); setIsSubmitting(false); setView('playing')
    } catch (error) { setGameError(error instanceof Error ? error.message : copy.apiError) }
    finally { setIsStarting(false) }
  }

  const moveToNextWord = () => {
    setRoundResult(null); setGameError('')
    setWordIndex((index) => (index + 1) % gameWords.length)
  }

  const submitAudio = async (audioFile) => {
    const word = gameWords[wordIndex]
    if (!word || isSubmitting) return
    const controller = new AbortController(); submitControllerRef.current = controller; setIsSubmitting(true)
    try {
      setRoundResult(await submitGameWord(gameResultId, { audio: audioFile, wordId: word.wordId }, { signal: controller.signal }))
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) setGameError(error instanceof Error ? error.message : copy.apiError)
    } finally { if (!controller.signal.aborted) setIsSubmitting(false) }
  }

  const handleStartRecording = async () => {
    if (isRecording || isSubmitting || typeof MediaRecorder === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices?.getUserMedia) setGameError(copy.microphoneUnsupported)
      return
    }
    setGameError('')
    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaStreamRef.current = stream
      setVisualizerStream(stream)
      const mimeType = getAudioMimeType()
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream)
      mediaRecorderRef.current = recorder; audioChunksRef.current = []
      recorder.ondataavailable = ({ data }) => { if (data.size > 0) audioChunksRef.current.push(data) }
      recorder.onerror = () => { stopStream(stream); setVisualizerStream(null); setIsRecording(false); setGameError(copy.recordingError) }
      recorder.onstop = () => {
        stopStream(stream); mediaStreamRef.current = null; setVisualizerStream(null); setIsRecording(false)
        const blob = new Blob(audioChunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        if (blob.size === 0) { setGameError(copy.emptyRecording); return }
        const extension = blob.type.includes('mp4') ? 'm4a' : 'webm'
        submitAudio(new File([blob], `game-word-${Date.now()}.${extension}`, { type: blob.type }))
      }
      recorder.start(); setIsRecording(true)
    } catch (error) {
      stopStream(stream)
      setVisualizerStream(null)
      const denied = error instanceof DOMException && (error.name === 'NotAllowedError' || error.name === 'SecurityError')
      setGameError(denied ? copy.microphoneDenied : copy.recordingError)
    }
  }

  const handleStopRecording = () => { if (mediaRecorderRef.current?.state === 'recording') mediaRecorderRef.current.stop() }
  const returnToLobby = () => {
    setView('lobby'); setGameResultId(null); gameResultIdRef.current = null; setGameWords([]); setFinalResult(null); setGameError(''); setHasFinishError(false); setIsSubmitting(false)
    setIsRankingsLoading(true); setRankingError(''); setMyRankingError('')
    setReloadRankingsKey((key) => key + 1)
  }

  if (view === 'guide') return <GameGuide copy={copy} isStarting={isStarting} onBack={() => setView('lobby')} onStart={handleStartGame} />
  if (view === 'playing') return <GamePlay copy={copy} currentWord={gameWords[wordIndex]} gameError={gameError} gameWords={gameWords} isFinishing={isFinishing} isRecording={isRecording} isSubmitting={isSubmitting} mediaStream={visualizerStream} onFinish={handleFinishGame} onNext={moveToNextWord} onRecord={isRecording ? handleStopRecording : handleStartRecording} onRetry={handleStartRecording} roundResult={roundResult} timeLeft={timeLeft} wordIndex={wordIndex} />
  if (view === 'result') return <GameFinalResult copy={copy} finalResult={finalResult} onBack={returnToLobby} onReplay={handleStartGame} />

  return <GameLanding copy={copy} gameError={gameError} isLoading={isRankingsLoading} isStarting={isStarting} myError={myRankingError} myRanking={myRanking} onGuide={() => setView('guide')} onStart={handleStartGame} rankingError={rankingError} rankings={rankings} />
}

export default Game
