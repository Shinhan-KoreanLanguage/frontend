function GameRecord({ copy, embedded = false, error, isLoading, record }) {
  return (
    <section
      aria-labelledby="my-record-title"
      className={`${embedded ? 'border-t border-slate-200' : 'mt-2 rounded-2xl border border-slate-200'} shrink-0 bg-slate-50 p-4`}
    >
      <h3 className="text-xs font-bold text-blue-700" id="my-record-title">
        {copy.myRecord}
      </h3>
      {isLoading && <p className="mt-1.5 text-[11px] text-slate-500">{copy.loading}</p>}
      {!isLoading && error && <p className="mt-1.5 text-[11px] text-red-600">{error}</p>}
      {!isLoading && !error && record?.hasRecord && (
        <div className="mt-3 grid grid-cols-3 divide-x divide-slate-200 text-center">
          <p><span className="block text-[10px] text-slate-500">{copy.myRank}</span><strong className="mt-1 block text-sm">{record.rank}{copy.rankUnit}</strong></p>
          <p><span className="block text-[10px] text-slate-500">{copy.bestScore}</span><strong className="mt-1 block text-sm">{record.bestScore}</strong></p>
          <p><span className="block text-[10px] text-slate-500">{copy.spokenWords}</span><strong className="mt-1 block text-sm">{record.spokenWordCount}</strong></p>
        </div>
      )}
      {!isLoading && !error && record && !record.hasRecord && (
        <p className="mt-1.5 text-[11px] text-slate-600">{copy.noRecord}</p>
      )}
    </section>
  )
}

export default GameRecord
