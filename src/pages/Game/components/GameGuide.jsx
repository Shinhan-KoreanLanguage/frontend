import { LuClock3, LuTarget, LuVolume2 } from 'react-icons/lu'
import GameImage from './GameImage.jsx'
import GamePageHeader from './GamePageHeader.jsx'

function GameGuide({ copy, isStarting, onBack, onStart }) {
  return (
    <section className="mx-auto flex h-full w-full max-w-[1040px] flex-col">
      <GamePageHeader copy={copy} />
      <div className="mt-4 flex flex-1 flex-col rounded-lg border border-slate-200 bg-white p-5">
        <div className="mx-auto grid w-full max-w-3xl flex-1 items-center gap-6 md:grid-cols-[1.15fr_0.85fr]">
          <ol className="space-y-2.5">
            {copy.guideSteps.map((step, index) => (
              <li className="grid grid-cols-[26px_28px_minmax(0,1fr)] items-center gap-2 text-xs leading-5 text-slate-700" key={step}>
                <span className="grid size-6 place-items-center rounded-full bg-blue-600 text-[11px] font-bold text-white">{index + 1}</span>
                {index === 0 ? <LuClock3 aria-hidden className="text-blue-500" size={18} /> : index === 1 ? <LuVolume2 aria-hidden className="text-blue-500" size={18} /> : <LuTarget aria-hidden className="text-blue-500" size={18} />}
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <GameImage compact copy={copy} />
        </div>
        <div className="mx-auto mt-4 grid w-full max-w-sm gap-2">
          <button className="h-10 rounded-lg bg-blue-600 text-sm font-semibold text-white disabled:opacity-60" disabled={isStarting} onClick={onStart} type="button">{isStarting ? copy.starting : copy.gameStart}</button>
          <button className="mx-auto h-8 px-5 text-xs font-semibold text-blue-600" onClick={onBack} type="button">{copy.back}</button>
        </div>
      </div>
    </section>
  )
}

export default GameGuide
