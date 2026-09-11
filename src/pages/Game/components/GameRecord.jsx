function GameRecord({ copy, embedded = false, error, isLoading, record }) {
  return (
    <section
      aria-labelledby="my-record-title"
      className={`${embedded ? 'border-t border-blue-100' : 'mt-2 rounded-lg border border-blue-100'} bg-blue-50 p-3`}
    >
      <h3 className="text-[11px] font-bold text-blue-700" id="my-record-title">
        {copy.myRecord}
      </h3>
      {isLoading && <p className="mt-1.5 text-[11px] text-slate-500">{copy.loading}</p>}
      {!isLoading && error && <p className="mt-1.5 text-[11px] text-red-600">{error}</p>}
      {!isLoading && !error && record?.hasRecord && (
        <div className="mt-2 grid grid-cols-3 divide-x divide-blue-100 text-center">
          <p><span className="block text-[10px] text-slate-500">{copy.myRank}</span><strong className="text-xs">{record.rank}{copy.rankUnit}</strong></p>
          <p><span className="block text-[10px] text-slate-500">{copy.bestScore}</span><strong className="text-xs">{record.bestScore}</strong></p>
          <p><span className="block text-[10px] text-slate-500">{copy.spokenWords}</span><strong className="text-xs">{record.spokenWordCount}</strong></p>
        </div>
      )}
      {!isLoading && !error && record && !record.hasRecord && (
        <p className="mt-1.5 text-[11px] text-slate-600">{copy.noRecord}</p>
      )}
    </section>
  )
}

export default GameRecord
