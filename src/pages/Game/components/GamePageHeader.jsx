function GamePageHeader({ copy, timeLeft }) {
  return (
    <header className="flex items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]">
          {copy.title}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
          {copy.description}
        </p>
      </div>
      {Number.isFinite(timeLeft) && (
        <div className="min-w-24 rounded-lg border border-slate-200 bg-white px-4 py-2 text-center">
          <span className="block text-[10px] text-slate-500">{copy.timeLeft}</span>
          <strong className="text-lg">
            {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:
            {String(timeLeft % 60).padStart(2, '0')}
          </strong>
        </div>
      )}
    </header>
  )
}

export default GamePageHeader
