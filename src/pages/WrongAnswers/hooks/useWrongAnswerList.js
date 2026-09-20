import { useEffect, useState } from 'react'
import { getWrongAnswers } from '@/api/wrongAnswerApi.js'

function useWrongAnswerList() {
  const [pageData, setPageData] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    const loadWrongAnswers = async () => {
      try {
        const data = await getWrongAnswers(
          {},
          { signal: controller.signal },
        )

        setPageData(data)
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

    loadWrongAnswers()

    return () => controller.abort()
  }, [])

  return {
    items: pageData?.content ?? [],
    pageData,
    errorMessage,
    isLoading,
  }
}

export default useWrongAnswerList
