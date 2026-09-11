import { LuTrophy } from 'react-icons/lu'

function GameRanking({ copy, embedded = false, error, isLoading, rankings }) {
  return (
    <section
      aria-labelledby="ranking-title"
      className={`flex min-h-0 flex-1 flex-col bg-white p-3 ${embedded ? '' : 'rounded-lg border border-slate-200'}`}
    >
      <h2
        className="flex items-center gap-2 border-b border-slate-100 pb-2.5 text-sm font-bold text-slate-950"
        id="ranking-title"
      >
        <LuTrophy aria-hidden className="text-amber-500" size={17} />
        {copy.ranking}
      </h2>
      <div className="mt-1 min-h-0 flex-1 overflow-y-auto pr-1">
        {isLoading && <p className="py-7 text-center text-xs text-slate-500">{copy.loading}</p>}
        {!isLoading && error && <p className="py-7 text-center text-xs text-red-600">{error}</p>}
        {!isLoading && !error && rankings.length === 0 && (
          <p className="py-7 text-center text-xs text-slate-500">{copy.noRanking}</p>
        )}
        {!isLoading && !error && rankings.map((item) => (
          <div
            className="grid min-h-8 grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2 border-b border-slate-50 py-1.5 last:border-0"
            key={`${item.rank}-${item.nickname}`}
          >
            <span className={`grid size-5 place-items-center rounded-full text-[10px] font-bold ${item.rank === 1 ? 'bg-amber-400 text-white' : item.rank === 2 ? 'bg-slate-300 text-white' : item.rank === 3 ? 'bg-orange-300 text-white' : 'text-slate-500'}`}>
              {item.rank}
            </span>
            <span className="truncate text-xs font-medium text-slate-700">{item.nickname}</span>
            <span className="text-xs font-bold text-blue-600">{item.bestScore} {copy.points}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default GameRanking
