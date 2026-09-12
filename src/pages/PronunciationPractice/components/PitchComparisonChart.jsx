import { createPitchPath } from './pitchUtils.js'

function PitchComparisonChart({ copy, highlights, nativePoints, userPoints, bounds }) {
  if (nativePoints.length + userPoints.length === 0) {
    return (
      <section className="rounded-lg border border-slate-200 p-4">
        <h3 className="text-base font-bold text-slate-950">{copy.pitchComparison}</h3>
        <p className="mt-4 rounded-md bg-slate-50 py-10 text-center text-sm text-slate-500">{copy.pitchDataUnavailable}</p>
      </section>
    )
  }

  const timeRange = bounds.maxTime - bounds.minTime || 1

  return (
    <section className="rounded-lg border border-slate-200 p-4" aria-labelledby="pitch-chart-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-bold text-slate-950" id="pitch-chart-title">
          {copy.pitchComparison}
        </h3>
        <div className="flex gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2 rounded-full bg-blue-500" />
            {copy.nativePitch}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2 rounded-full bg-emerald-500" />
            {copy.userPitch}
          </span>
        </div>
      </div>

      <div className="mt-3 overflow-hidden rounded-md bg-slate-50 p-2">
        <svg
          aria-label={copy.pitchComparison}
          className="h-28 w-full"
          preserveAspectRatio="none"
          role="img"
          viewBox="0 0 600 180"
        >
          {highlights.map(({ end, start }, index) => {
            const x = ((start - bounds.minTime) / timeRange) * 600
            const width = ((end - start) / timeRange) * 600
            return (
              <rect
                fill="#fee2e2"
                key={`${start}-${end}-${index}`}
                opacity="0.7"
                width={Math.max(width, 2)}
                x={x}
                y="0"
                height="180"
              />
            )
          })}
          {[40, 80, 120, 160].map((y) => (
            <line key={y} stroke="#e2e8f0" strokeWidth="1" x1="0" x2="600" y1={y} y2={y} />
          ))}
          {nativePoints.length > 0 && (
            <path
              d={createPitchPath(nativePoints, bounds)}
              fill="none"
              stroke="#3b82f6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          )}
          {userPoints.length > 0 && (
            <path
              d={createPitchPath(userPoints, bounds)}
              fill="none"
              stroke="#10b981"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      </div>
      {(nativePoints.length === 0 || userPoints.length === 0) && (
        <p className="mt-2 text-xs text-amber-700">
          {nativePoints.length === 0 ? copy.nativePitchUnavailable : copy.userPitchUnavailable}
        </p>
      )}
    </section>
  )
}

export default PitchComparisonChart
