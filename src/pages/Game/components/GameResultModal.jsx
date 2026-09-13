import { LuMedal, LuVolume2 } from 'react-icons/lu'

function GameResultModal({ copy, onNext, roundResult }) {
  if (!roundResult) return null

  return (
    <div aria-labelledby="game-round-result-title" className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-xs rounded-lg bg-white p-6 text-center shadow-lg">
        <div className={`mx-auto grid size-10 place-items-center rounded-full ${roundResult.isCorrect ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-500'}`}>
          {roundResult.isCorrect ? <LuMedal aria-hidden size={22} /> : <LuVolume2 aria-hidden size={21} />}
        </div>
        <h2 className="mt-3 text-xl font-bold" id="game-round-result-title">{roundResult.isCorrect ? copy.correct : copy.incorrect}</h2>
        <p className="mt-3 text-xs font-semibold text-slate-500">{copy.accuracy}<strong className="ml-2 text-xl text-slate-950">{roundResult.accuracy}%</strong></p>
        <button className="mt-5 h-9 rounded-lg bg-blue-600 px-5 text-xs font-semibold text-white" onClick={onNext} type="button">{copy.next}</button>
      </div>
    </div>
  )
}

export default GameResultModal
