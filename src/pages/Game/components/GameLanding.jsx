import { LuBookOpen } from 'react-icons/lu'
import GameImage from './GameImage.jsx'
import GamePageHeader from './GamePageHeader.jsx'
import GameRanking from './GameRanking.jsx'
import GameRecord from './GameRecord.jsx'

function GameLanding({ copy, gameError, isLoading, isStarting, myError, myRanking, onGuide, onStart, rankingError, rankings }) {
  return (
    <section className="relative isolate h-full w-full">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-x-4 -inset-y-5 -z-10 bg-white min-[769px]:-inset-x-6" />
      <div className="mx-auto flex h-full w-full max-w-[1120px] flex-col">
        <GamePageHeader copy={copy} />
        <div className="mt-4 grid min-h-0 items-stretch gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.9fr)]">
          <section className="flex min-h-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <GameImage copy={copy} />
            {gameError && <p className="mt-2 text-center text-xs text-red-600">{gameError}</p>}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="h-11 rounded-xl border border-blue-500 bg-white text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50" onClick={onGuide} type="button">
                <LuBookOpen aria-hidden className="mr-2 inline" />{copy.gameGuide}
              </button>
              <button className="h-11 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:opacity-60" disabled={isStarting} onClick={onStart} type="button">
                {isStarting ? copy.starting : copy.gameStart}
              </button>
            </div>
          </section>
          <aside className="flex min-h-[420px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:h-[420px]">
            <GameRanking copy={copy} embedded error={rankingError} isLoading={isLoading} rankings={rankings} />
            <GameRecord copy={copy} embedded error={myError} isLoading={isLoading} record={myRanking} />
          </aside>
        </div>
      </div>
    </section>
  )
}

export default GameLanding
