import { LuTrophy } from 'react-icons/lu'

function groupRankingsByScore(rankings) {
  return rankings.reduce((groups, item, index) => {
    const previousGroup = groups.at(-1)

    if (previousGroup?.score === item.bestScore) {
      previousGroup.items.push(item)
      return groups
    }

    groups.push({
      displayRank: index + 1,
      items: [item],
      score: item.bestScore,
    })
    return groups
  }, [])
}

function GameRanking({ copy, embedded = false, error, isLoading, rankings }) {
  const rankingGroups = groupRankingsByScore(rankings)

  return (
    <section
      aria-labelledby="ranking-title"
      className={`flex min-h-0 flex-1 flex-col bg-white p-4 ${embedded ? '' : 'rounded-2xl border border-slate-200'}`}
    >
      <h2
        className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-3 text-sm font-bold text-slate-950"
        id="ranking-title"
      >
        <LuTrophy aria-hidden className="text-amber-500" size={17} />
        {copy.ranking}
      </h2>
      <div className="mt-2 min-h-0 flex-1 overflow-y-auto pr-1.5 [scrollbar-color:#CBD5E1_transparent] [scrollbar-width:thin]">
        {isLoading && <p className="py-7 text-center text-xs text-slate-500">{copy.loading}</p>}
        {!isLoading && error && <p className="py-7 text-center text-xs text-red-600">{error}</p>}
        {!isLoading && !error && rankings.length === 0 && (
          <p className="py-7 text-center text-xs text-slate-500">{copy.noRanking}</p>
        )}
        {!isLoading && !error && rankingGroups.map((group) => {
          const isTied = group.items.length > 1
          const rankClass = group.displayRank === 1 ? 'bg-amber-400 text-white' : group.displayRank === 2 ? 'bg-slate-300 text-white' : group.displayRank === 3 ? 'bg-orange-300 text-white' : 'text-slate-500'

          if (!isTied) {
            const [item] = group.items
            return (
              <div className="grid min-h-9 grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-2 border-b border-slate-100 px-1 py-2 last:border-0" key={`${item.rank}-${item.nickname}`}>
                <span className={`grid size-6 place-items-center rounded-full text-[10px] font-bold ${rankClass}`}>{group.displayRank}</span>
                <span className="truncate text-xs font-medium text-slate-700">{item.nickname}</span>
                <span className="text-xs font-bold text-blue-600">{item.bestScore} {copy.points}</span>
              </div>
            )
          }

          return (
            <div className="my-2 rounded-xl bg-slate-100 p-2.5" key={`tie-${group.displayRank}-${group.score}`}>
              <div className="flex items-center gap-2 pb-2 text-[10px] font-bold text-slate-600">
                <span className={`grid size-6 place-items-center rounded-full ${rankClass}`}>{group.displayRank}</span>
                <span>{copy.tiedRank} {group.displayRank}{copy.rankUnit}</span>
              </div>
              <div className="divide-y divide-slate-200">
                {group.items.map((item) => (
                  <div className="grid min-h-7 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 pl-7" key={`${item.rank}-${item.nickname}`}>
                    <span className="truncate text-xs font-medium text-slate-700">{item.nickname}</span>
                    <span className="text-xs font-bold text-blue-600">{item.bestScore} {copy.points}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default GameRanking
