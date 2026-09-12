function DetailItem({ label, value }) {
  if (!value) return null

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <dt className="text-xs font-semibold text-slate-500">{label}</dt>
      <dd className="mt-1.5 whitespace-pre-wrap text-sm font-medium leading-6 text-slate-900">
        {value}
      </dd>
    </div>
  )
}

export default DetailItem
