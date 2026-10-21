import { useCallback, useEffect, useRef, useState } from 'react'
import { getWrongAnswers } from '@/api/wrongAnswerApi.js'

function useWrongAnswerList({
  solved,
  categoryId = '',
  difficulty = '',
  keyword = '',
  sort = 'lastAttemptedAt,desc',
} = {}) {
  const [pageData, setPageData] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)
  const [loadMoreErrorMessage, setLoadMoreErrorMessage] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const loadMoreControllerRef = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    loadMoreControllerRef.current?.abort()

    const loadWrongAnswers = async () => {
      setIsLoading(true)
      setErrorMessage(null)
      setLoadMoreErrorMessage(null)
      setIsLoadingMore(false)

      try {
        const data = await getWrongAnswers(
          { solved, categoryId, difficulty, keyword, sort },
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

    return () => {
      controller.abort()
      loadMoreControllerRef.current?.abort()
    }
  }, [categoryId, difficulty, keyword, solved, sort])

  const loadMore = useCallback(async () => {
    if (!pageData?.hasNext || isLoadingMore) return

    loadMoreControllerRef.current?.abort()
    const controller = new AbortController()
    loadMoreControllerRef.current = controller
    setIsLoadingMore(true)
    setLoadMoreErrorMessage(null)

    try {
      const nextPage = await getWrongAnswers(
        {
          solved,
          categoryId,
          difficulty,
          keyword,
          sort,
          page: pageData.page + 1,
          size: pageData.size,
        },
        { signal: controller.signal },
      )

      setPageData((currentPage) => {
        if (!currentPage) return nextPage

        const knownIds = new Set(
          currentPage.content.map((item) => item.wrongId),
        )

        return {
          ...nextPage,
          content: [
            ...currentPage.content,
            ...nextPage.content.filter((item) => !knownIds.has(item.wrongId)),
          ],
        }
      })
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      setLoadMoreErrorMessage(error instanceof Error ? error.message : '')
    } finally {
      if (!controller.signal.aborted) setIsLoadingMore(false)
    }
  }, [categoryId, difficulty, isLoadingMore, keyword, pageData, solved, sort])

  return {
    items: pageData?.content ?? [],
    pageData,
    errorMessage,
    hasNext: pageData?.hasNext ?? false,
    isLoading,
    isLoadingMore,
    loadMore,
    loadMoreErrorMessage,
  }
}

export default useWrongAnswerList
