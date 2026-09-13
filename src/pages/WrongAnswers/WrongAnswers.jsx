import { useEffect, useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router'
import { getWrongAnswers } from '@/api/wrongAnswerApi.js'
import { DEFAULT_LANGUAGE } from '@/localization/authTranslations.js'
import { wrongAnswerTranslations } from '@/localization/wrongAnswerTranslations.js'
import WrongAnswerCard from './components/WrongAnswerCard.jsx'
import { MOCK_WRONG_ANSWERS } from './wrongAnswerMocks.js'

const CATEGORY_KEYS = {
  '음절 학습': 'syllable',
  '단어 학습': 'word',
  '문장 학습': 'sentence',
  '일상 회화': 'dailyConversation',
  '여행 회화': 'travelConversation',
  'K-문화 표현': 'kCulture',
  '신조어/밈': 'slang',
}

function getWrongAnswerDescription(item) {
  return item.meaning || item.standardPronunciationText
}

function getCategoryLabel(categoryName, copy) {
  const categoryKey = CATEGORY_KEYS[categoryName]

  return categoryKey ? copy.categories[categoryKey] : categoryName
}

function WrongAnswers() {
  const [searchParams] = useSearchParams()
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? DEFAULT_LANGUAGE
  const copy =
    wrongAnswerTranslations[language] ??
    wrongAnswerTranslations[DEFAULT_LANGUAGE]
  const [contentItems, setContentItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const isMockMode =
    import.meta.env.DEV && searchParams.get('mock') === 'true'

  useEffect(() => {
    const controller = new AbortController()

    async function loadWrongAnswers() {
      setIsLoading(true)
      setErrorMessage('')

      if (isMockMode) {
        setContentItems(MOCK_WRONG_ANSWERS)
        setIsLoading(false)
        return
      }

      try {
        const data = await getWrongAnswers(
          {
            tab: 'ALL',
            solved: false,
            page: 0,
            size: 20,
            sort: 'lastAttemptedAt,DESC',
          },
          { signal: controller.signal },
        )

        setContentItems(data.content)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setContentItems([])
        setErrorMessage(
          error instanceof Error
            ? error.message
            : copy.errorMessage,
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadWrongAnswers()

    return () => controller.abort()
  }, [copy.errorMessage, isMockMode])

  const handleStartLearning = (contentId) => {
    // TODO: 발음 학습 화면이 준비되면 contentId를 전달합니다.
    console.log('학습 시작:', contentId)
  }

  return (
    <section
      aria-labelledby="wrong-answers-title"
      className="flex h-full min-h-0 w-full flex-col pt-3 sm:pt-4"
    >
      <header className="shrink-0">
        <h1
          className="text-2xl font-bold tracking-[-0.02em] text-slate-950 sm:text-[28px]"
          id="wrong-answers-title"
        >
          {copy.title}
        </h1>

        <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
          {copy.description}
        </p>
      </header>

      <div className="mt-5 min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        {isLoading ? (
          <p
            className="py-16 text-center text-sm text-slate-500"
            role="status"
          >
            {copy.loadingMessage}
          </p>
        ) : errorMessage ? (
          <p
            className="py-16 text-center text-sm text-red-600"
            role="alert"
          >
            {errorMessage}
          </p>
        ) : contentItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {contentItems.map((item) => (
              <WrongAnswerCard
                actionLabel={copy.startAction}
                badgeLabel={
                  copy.difficulties[item.difficulty] ?? item.difficulty
                }
                categoryLabel={getCategoryLabel(
                  item.categoryName,
                  copy,
                )}
                description={getWrongAnswerDescription(item)}
                key={item.wrongId}
                onAction={() => handleStartLearning(item.contentId)}
                title={item.text}
                variant={
                  item.contentType === 'SENTENCE'
                    ? 'sentence'
                    : 'word'
                }
              />
            ))}
          </div>
        ) : (
          <p
            className="py-16 text-center text-sm text-slate-500"
            role="status"
          >
            {copy.emptyMessage}
          </p>
        )}
      </div>
    </section>
  )
}

export default WrongAnswers
