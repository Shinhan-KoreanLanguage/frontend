import { useEffect, useState } from 'react'
import { getWrongAnswerSummary } from '@/api/wrongAnswerApi.js'

function useWrongAnswerSummary() {
  const [summary, setSummary] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    const loadSummary = async () => {
      try {
        const data = await getWrongAnswerSummary({
          signal: controller.signal,
        })

        setSummary(data)
        setErrorMessage(null)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setErrorMessage(error instanceof Error ? error.message : '')
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadSummary()

    return () => controller.abort()
  }, [])

  return { summary, errorMessage, isLoading }
}

export default useWrongAnswerSummary
