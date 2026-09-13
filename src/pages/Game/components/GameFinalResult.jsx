import { LuMedal } from 'react-icons/lu'

function GameFinalResult({ copy, finalResult, onBack, onReplay }) {
  return (
    <section className="mx-auto grid h-full w-full max-w-[1128px] place-items-center">
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center">
        <LuMedal aria-hidden className="mx-auto text-amber-500" size={48} />
        <h1 className="mt-4 text-2xl font-bold">{copy.finalScore}</h1>
        <p className="mt-5 text-5xl font-bold text-blue-600">{finalResult?.score}<span className="ml-1 text-base">{copy.scoreUnit}</span></p>
        {finalResult?.isNewBestScore && <p className="mt-3 font-semibold text-emerald-600">{copy.newBest}</p>}
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button className="h-11 rounded-lg border border-blue-500 font-semibold text-blue-600" onClick={onBack} type="button">{copy.back}</button>
          <button className="h-11 rounded-lg bg-blue-600 font-semibold text-white" onClick={onReplay} type="button">{copy.replay}</button>
        </div>
      </div>
    </section>
  )
}

export default GameFinalResult
