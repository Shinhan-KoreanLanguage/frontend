function FormField({ id, label, ...inputProps }) {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium text-slate-900" htmlFor={id}>
        {label}
      </label>
      <input
        className="
          h-11 w-full rounded-md px-3
          border border-slate-300 bg-white
          text-sm text-slate-900 placeholder:text-slate-400
          outline-none transition
          focus:border-blue-600 focus:ring-2 focus:ring-blue-100
        "
        id={id}
        {...inputProps}
      />
    </div>
  )
}

export default FormField
