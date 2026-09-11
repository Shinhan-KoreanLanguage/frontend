import { useEffect, useRef } from 'react'

const FFT_SIZE = 256

function drawIdleLine(canvas) {
  const context = canvas.getContext('2d')
  if (!context) return

  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const pixelRatio = window.devicePixelRatio || 1

  canvas.width = Math.max(1, Math.floor(width * pixelRatio))
  canvas.height = Math.max(1, Math.floor(height * pixelRatio))
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  context.clearRect(0, 0, width, height)
  context.beginPath()
  context.moveTo(0, height / 2)
  context.lineTo(width, height / 2)
  context.strokeStyle = '#cbd5e1'
  context.lineWidth = 2
  context.stroke()
}

function RecordingVisualizer({ isRecording, stream }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    if (!isRecording || !stream) {
      drawIdleLine(canvas)
      return undefined
    }

    const AudioContextClass = window.AudioContext ?? window.webkitAudioContext
    if (!AudioContextClass) {
      drawIdleLine(canvas)
      return undefined
    }

    const audioContext = new AudioContextClass()
    const analyser = audioContext.createAnalyser()
    const source = audioContext.createMediaStreamSource(stream)
    let animationFrameId

    analyser.fftSize = FFT_SIZE
    const samples = new Uint8Array(analyser.frequencyBinCount)
    source.connect(analyser)
    audioContext.resume().catch(() => {})

    const draw = () => {
      const context = canvas.getContext('2d')
      if (!context) return

      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const pixelRatio = window.devicePixelRatio || 1
      const targetWidth = Math.max(1, Math.floor(width * pixelRatio))
      const targetHeight = Math.max(1, Math.floor(height * pixelRatio))

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth
        canvas.height = targetHeight
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.clearRect(0, 0, width, height)
      analyser.getByteTimeDomainData(samples)
      context.beginPath()

      const sliceWidth = width / Math.max(1, samples.length - 1)
      samples.forEach((sample, index) => {
        const x = index * sliceWidth
        const y = (sample / 128) * (height / 2)
        if (index === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      })

      context.strokeStyle = '#60a5fa'
      context.lineWidth = 2
      context.stroke()
      animationFrameId = window.requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      source.disconnect()
      analyser.disconnect()
      audioContext.close().catch(() => {})
    }
  }, [isRecording, stream])

  return (
    <div aria-hidden className="col-span-2 h-10 min-w-0 overflow-hidden sm:col-span-1">
      <canvas className="block h-full w-full" ref={canvasRef} />
    </div>
  )
}

export default RecordingVisualizer
