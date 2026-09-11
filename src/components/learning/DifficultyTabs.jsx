function DifficultyTabs({ ariaLabel, levels, onChange, value }) {
  return (
    <div aria-label={ariaLabel} className="grid gap-4" role="group">
      {levels.map((level) => {
        const isSelected = level.id === value

        return (
          <button
            aria-pressed={isSelected}
            className={`flex min-h-[116px] w-full items-center gap-4 rounded-xl border px-5 py-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              isSelected
                ? 'border-blue-400 bg-blue-50 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
            }`}
            key={level.id}
            onClick={() => onChange(level.id)}
            type="button"
          >
            <span
              aria-hidden="true"
              className={`size-3.5 shrink-0 rounded-full ${
                isSelected ? 'bg-blue-500' : 'bg-slate-300'
              }`}
            />
            <span className="min-w-0">
              <span className="block text-lg font-bold text-slate-950">
                {level.title}
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">
                {level.description}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default DifficultyTabs
