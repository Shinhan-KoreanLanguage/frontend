import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { getAllWrongAnswers } from '@/api/wrongAnswerApi.js'

function useWrongAnswerReview(filters) {
  const navigate = useNavigate()
  const controllerRef = useRef(null)
  const [errorMessage, setErrorMessage] = useState(null)
  const [isStarting, setIsStarting] = useState(false)

  useEffect(() => () => controllerRef.current?.abort(), [])

  const startReview = async () => {
    if (isStarting) return

    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setErrorMessage(null)
    setIsStarting(true)

    try {
      const items = await getAllWrongAnswers(
        { ...filters, solved: false },
        { signal: controller.signal },
      )
      const contentIds = items.map((item) => item.contentId)

      if (contentIds.length === 0) return

      navigate(`/learning/practice/${contentIds[0]}`, {
        state: { wrongAnswerReview: { contentIds, index: 0 } },
      })
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      setErrorMessage(error instanceof Error ? error.message : '')
    } finally {
      if (!controller.signal.aborted) setIsStarting(false)
    }
  }

  return { errorMessage, isStarting, startReview }
}

export default useWrongAnswerReview
