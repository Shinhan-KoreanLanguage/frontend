function LearningStatusFilter({
  id = 'learning-status-filter',
  label,
  onChange,
  options,
  value,
}) {
  return (
    <div className="shrink-0">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <select
        className="h-10 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        id={id}
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default LearningStatusFilter
