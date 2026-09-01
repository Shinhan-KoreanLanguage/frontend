import { useCallback, useEffect, useRef, useState } from 'react'
import { LuBookOpen, LuClock3, LuLoaderCircle, LuMedal, LuMic, LuRotateCcw, LuSquare, LuTarget, LuTrophy, LuVolume2 } from 'react-icons/lu'
import { useOutletContext } from 'react-router'
import { finishGame, getMyRanking, getTopRankings, startGame, submitGameWord } from '@/api/gameApi.js'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { gameTranslations } from '@/localization/gameTranslations.js'

const GAME_CATEGORY_ID = 1
const GAME_DURATION_SECONDS = 60

function getAudioMimeType() {
  return ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find((type) => MediaRecorder.isTypeSupported(type)) ?? ''
}

function stopStream(stream) {
  stream?.getTracks().forEach((track) => track.stop())
}

function RankingPanel({ copy, error, isLoading, rankings }) {
  return (
    <section className="flex min-h-0 flex-1 flex-col rounded-lg border border-slate-200 bg-white p-3" aria-labelledby="ranking-title">
      <h2 className="flex items-center gap-2 border-b border-slate-100 pb-2.5 text-sm font-bold text-slate-950" id="ranking-title">
        <LuTrophy aria-hidden className="text-amber-500" size={17} />{copy.ranking}
      </h2>
      <div className="mt-1 min-h-0 flex-1 overflow-y-auto pr-1">
        {isLoading && <p className="py-7 text-center text-xs text-slate-500">{copy.loading}</p>}
        {!isLoading && error && <p className="py-7 text-center text-xs text-red-600">{error}</p>}
        {!isLoading && !error && rankings.length === 0 && <p className="py-7 text-center text-xs text-slate-500">{copy.noRanking}</p>}
        {!isLoading && !error && rankings.map((item) => (
          <div className="grid min-h-8 grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2 border-b border-slate-50 py-1.5 last:border-0" key={`${item.rank}-${item.nickname}`}>
            <span className={`grid size-5 place-items-center rounded-full text-[10px] font-bold ${item.rank === 1 ? 'bg-amber-400 text-white' : item.rank === 2 ? 'bg-slate-300 text-white' : item.rank === 3 ? 'bg-orange-300 text-white' : 'text-slate-500'}`}>{item.rank}</span>
            <span className="truncate text-xs font-medium text-slate-700">{item.nickname}</span>
            <span className="text-xs font-bold text-blue-600">{item.bestScore} {copy.points}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function MyRecord({ copy, error, isLoading, record }) {
  return (
    <section className="mt-2 rounded-lg border border-blue-100 bg-blue-50 p-3" aria-labelledby="my-record-title">
      <h3 className="text-[11px] font-bold text-blue-700" id="my-record-title">{copy.myRecord}</h3>
      {isLoading && <p className="mt-1.5 text-[11px] text-slate-500">{copy.loading}</p>}
      {!isLoading && error && <p className="mt-1.5 text-[11px] text-red-600">{error}</p>}
      {!isLoading && !error && record?.hasRecord && (
        <div className="mt-2 grid grid-cols-3 divide-x divide-blue-100 text-center">
          <p><span className="block text-[10px] text-slate-500">{copy.myRank}</span><strong className="text-xs">{record.rank}{copy.rankUnit}</strong></p>
          <p><span className="block text-[10px] text-slate-500">{copy.bestScore}</span><strong className="text-xs">{record.bestScore}</strong></p>
          <p><span className="block text-[10px] text-slate-500">{copy.spokenWords}</span><strong className="text-xs">{record.spokenWordCount}</strong></p>
        </div>
      )}
      {!isLoading && !error && record && !record.hasRecord && <p className="mt-1.5 text-[11px] text-slate-600">{copy.noRecord}</p>}
    </section>
  )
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
      const mimeType = getAudioMimeType()
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream)
      mediaRecorderRef.current = recorder; audioChunksRef.current = []
      recorder.ondataavailable = ({ data }) => { if (data.size > 0) audioChunksRef.current.push(data) }
      recorder.onerror = () => { stopStream(stream); setIsRecording(false); setGameError(copy.recordingError) }
      recorder.onstop = () => {
        stopStream(stream); mediaStreamRef.current = null; setIsRecording(false)
        const blob = new Blob(audioChunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        if (blob.size === 0) { setGameError(copy.emptyRecording); return }
        const extension = blob.type.includes('mp4') ? 'm4a' : 'webm'
        submitAudio(new File([blob], `game-word-${Date.now()}.${extension}`, { type: blob.type }))
      }
      recorder.start(); setIsRecording(true)
    } catch (error) {
      stopStream(stream)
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

  if (view === 'guide') return <Guide copy={copy} isStarting={isStarting} onBack={() => setView('lobby')} onStart={handleStartGame} />
  if (view === 'playing') return <Playing copy={copy} currentWord={gameWords[wordIndex]} gameError={gameError} gameWords={gameWords} isFinishing={isFinishing} isRecording={isRecording} isSubmitting={isSubmitting} onFinish={handleFinishGame} onNext={moveToNextWord} onRecord={isRecording ? handleStopRecording : handleStartRecording} onRetry={handleStartRecording} roundResult={roundResult} timeLeft={timeLeft} wordIndex={wordIndex} />
  if (view === 'result') return <Result copy={copy} finalResult={finalResult} onBack={returnToLobby} onReplay={handleStartGame} />

  return <Lobby copy={copy} gameError={gameError} isLoading={isRankingsLoading} isStarting={isStarting} myError={myRankingError} myRanking={myRanking} onGuide={() => setView('guide')} onStart={handleStartGame} rankingError={rankingError} rankings={rankings} />
}

function PageHeader({ copy, timeLeft }) {
  return <header className="flex items-start justify-between gap-4"><div><h1 className="text-xl font-bold text-slate-950">{copy.title}</h1><p className="mt-1 text-xs text-slate-500">{copy.description}</p></div>{Number.isFinite(timeLeft) && <div className="min-w-24 rounded-lg border border-slate-200 bg-white px-4 py-2 text-center"><span className="block text-[10px] text-slate-500">{copy.timeLeft}</span><strong className="text-lg">{String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}</strong></div>}</header>
}

function GameImageSlot({ copy, compact = false }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-blue-50 via-white to-indigo-50 ${compact ? 'min-h-48' : 'min-h-0 flex-1'}`} data-game-image-slot>
      <LuClock3 aria-hidden className="absolute left-[10%] top-[18%] text-blue-300" size={compact ? 22 : 28} />
      <LuVolume2 aria-hidden className="absolute right-[11%] top-[26%] text-indigo-300" size={compact ? 21 : 27} />
      <LuTarget aria-hidden className="absolute bottom-[16%] left-[16%] text-amber-300" size={compact ? 20 : 25} />
      <div className="grid size-32 place-items-center rounded-full border border-dashed border-blue-200 bg-white/70 text-center text-[11px] font-medium text-slate-400" aria-label={copy.gameIllustration} role="img">
        {copy.gameIllustration}
      </div>
    </div>
  )
}

function Lobby({ copy, gameError, isLoading, isStarting, myError, myRanking, onGuide, onStart, rankingError, rankings }) {
  return <section className="mx-auto flex h-full w-full max-w-[1040px] flex-col"><PageHeader copy={copy} /><div className="mt-4 grid min-h-0 flex-1 gap-3 lg:grid-cols-[minmax(0,1.75fr)_minmax(260px,0.72fr)]"><section className="flex min-h-0 flex-col rounded-lg border border-slate-200 bg-white p-3"><GameImageSlot copy={copy} />{gameError && <p className="mt-2 text-center text-xs text-red-600">{gameError}</p>}<div className="mt-3 grid grid-cols-2 gap-2"><button className="h-10 rounded-lg border border-blue-500 text-sm font-semibold text-blue-600" onClick={onGuide} type="button"><LuBookOpen aria-hidden className="mr-2 inline" />{copy.gameGuide}</button><button className="h-10 rounded-lg bg-blue-600 text-sm font-semibold text-white disabled:opacity-60" disabled={isStarting} onClick={onStart} type="button">{isStarting ? copy.starting : copy.gameStart}</button></div></section><div className="flex min-h-0 flex-col"><RankingPanel copy={copy} error={rankingError} isLoading={isLoading} rankings={rankings} /><MyRecord copy={copy} error={myError} isLoading={isLoading} record={myRanking} /></div></div></section>
}

function Guide({ copy, isStarting, onBack, onStart }) {
  return <section className="mx-auto flex h-full w-full max-w-[1040px] flex-col"><PageHeader copy={copy} /><div className="mt-4 flex flex-1 flex-col rounded-lg border border-slate-200 bg-white p-5"><div className="mx-auto grid w-full max-w-3xl flex-1 items-center gap-6 md:grid-cols-[1.15fr_0.85fr]"><ol className="space-y-2.5">{copy.guideSteps.map((step, index) => <li className="grid grid-cols-[26px_28px_minmax(0,1fr)] items-center gap-2 text-xs leading-5 text-slate-700" key={step}><span className="grid size-6 place-items-center rounded-full bg-blue-600 text-[11px] font-bold text-white">{index + 1}</span>{index === 0 ? <LuClock3 aria-hidden className="text-blue-500" size={18} /> : index === 1 ? <LuVolume2 aria-hidden className="text-blue-500" size={18} /> : <LuTarget aria-hidden className="text-blue-500" size={18} />}<span>{step}</span></li>)}</ol><GameImageSlot compact copy={copy} /></div><div className="mx-auto mt-4 grid w-full max-w-sm gap-2"><button className="h-10 rounded-lg bg-blue-600 text-sm font-semibold text-white disabled:opacity-60" disabled={isStarting} onClick={onStart} type="button">{isStarting ? copy.starting : copy.gameStart}</button><button className="mx-auto h-8 px-5 text-xs font-semibold text-blue-600" onClick={onBack} type="button">{copy.back}</button></div></div></section>
}

function Playing({ copy, currentWord, gameError, gameWords, isFinishing, isRecording, isSubmitting, onFinish, onNext, onRecord, onRetry, roundResult, timeLeft, wordIndex }) {
  const waveformBars = [8, 14, 22, 12, 28, 18, 10, 24, 16, 8, 20, 12]

  return <section className="mx-auto flex h-full w-full max-w-[1040px] flex-col"><PageHeader copy={copy} timeLeft={timeLeft} /><div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-5 text-center"><div className="w-full max-w-2xl"><p className="text-[11px] font-medium text-slate-400">{copy.question} {wordIndex + 1} / {gameWords.length}</p><h2 className="mt-4 break-keep text-3xl font-bold text-slate-950">{currentWord?.text}</h2><div className={`mx-auto mt-6 flex max-w-md items-center gap-3 rounded-lg border px-4 py-3 text-left ${isRecording ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-slate-50'}`}><button className={`grid size-10 shrink-0 place-items-center rounded-full text-white ${isRecording ? 'bg-blue-600' : 'bg-slate-400'} disabled:opacity-60`} disabled={isSubmitting || isFinishing} onClick={onRecord} type="button">{isSubmitting ? <LuLoaderCircle aria-hidden className="animate-spin" size={20} /> : isRecording ? <LuSquare aria-hidden size={17} /> : <LuMic aria-hidden size={19} />}</button><div className="min-w-0 flex-1"><p className="text-xs font-semibold text-blue-700">{isSubmitting ? copy.submitting : isRecording ? copy.recording : copy.startRecording}</p><div aria-hidden className="mt-1.5 flex h-7 items-center gap-1">{waveformBars.map((height, index) => <span className={`${isRecording ? 'bg-blue-400' : 'bg-slate-300'} w-1 rounded-full`} key={`${height}-${index}`} style={{ height }} />)}</div></div></div>{gameError && <p className="mt-3 text-xs text-red-600">{gameError}</p>}<div className="mx-auto mt-7 grid max-w-2xl gap-2 sm:grid-cols-3"><button className="h-10 rounded-lg border border-slate-300 text-sm font-semibold text-slate-600 disabled:opacity-50" disabled={isRecording || isSubmitting || isFinishing} onClick={onNext} type="button">{copy.skip}</button><button className="h-10 rounded-lg border border-slate-300 text-sm font-semibold text-slate-600 disabled:opacity-50" disabled={isRecording || isSubmitting || isFinishing} onClick={onRetry} type="button"><LuRotateCcw aria-hidden className="mr-2 inline" />{copy.retrySpeech}</button><button className="h-10 rounded-lg border border-red-300 text-sm font-semibold text-red-600 disabled:opacity-50" disabled={isFinishing} onClick={onFinish} type="button">{isFinishing ? copy.finishing : copy.endGame}</button></div></div></div>{roundResult && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-4" role="dialog" aria-modal="true"><div className="w-full max-w-xs rounded-lg bg-white p-6 text-center shadow-lg"><div className={`mx-auto grid size-10 place-items-center rounded-full ${roundResult.isCorrect ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-500'}`}>{roundResult.isCorrect ? <LuMedal aria-hidden size={22} /> : <LuVolume2 aria-hidden size={21} />}</div><h2 className="mt-3 text-xl font-bold">{roundResult.isCorrect ? copy.correct : copy.incorrect}</h2><p className="mt-3 text-xs font-semibold text-slate-500">{copy.accuracy}<strong className="ml-2 text-xl text-slate-950">{roundResult.accuracy}%</strong></p><button className="mt-5 h-9 rounded-lg bg-blue-600 px-5 text-xs font-semibold text-white" onClick={onNext} type="button">{copy.next}</button></div></div>}</section>
}

function Result({ copy, finalResult, onBack, onReplay }) {
  return <section className="mx-auto grid h-full w-full max-w-[1128px] place-items-center"><div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center"><LuMedal aria-hidden className="mx-auto text-amber-500" size={48} /><h1 className="mt-4 text-2xl font-bold">{copy.finalScore}</h1><p className="mt-5 text-5xl font-bold text-blue-600">{finalResult?.score}<span className="ml-1 text-base">{copy.scoreUnit}</span></p>{finalResult?.isNewBestScore && <p className="mt-3 font-semibold text-emerald-600">{copy.newBest}</p>}<div className="mt-8 grid grid-cols-2 gap-3"><button className="h-11 rounded-lg border border-blue-500 font-semibold text-blue-600" onClick={onBack} type="button">{copy.back}</button><button className="h-11 rounded-lg bg-blue-600 font-semibold text-white" onClick={onReplay} type="button">{copy.replay}</button></div></div></section>
}

export default Game
