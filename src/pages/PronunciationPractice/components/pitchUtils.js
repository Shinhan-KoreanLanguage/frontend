export function createPitchPath(points, bounds) {
  const { maxPitch, maxTime, minPitch, minTime } = bounds
  const timeRange = maxTime - minTime || 1
  const pitchRange = maxPitch - minPitch || 1

  return points
    .map(({ pitch, time }, index) => {
      const x = ((time - minTime) / timeRange) * 600
      const y = 160 - ((pitch - minPitch) / pitchRange) * 140
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`
    })
    .join(' ')
}

export function getPitchBounds(points) {
  const bounds = {
    maxPitch: -Infinity,
    maxTime: -Infinity,
    minPitch: Infinity,
    minTime: Infinity,
  }
  for (const { pitch, time } of points) {
    bounds.maxPitch = Math.max(bounds.maxPitch, pitch)
    bounds.maxTime = Math.max(bounds.maxTime, time)
    bounds.minPitch = Math.min(bounds.minPitch, pitch)
    bounds.minTime = Math.min(bounds.minTime, time)
  }
  return bounds
}
