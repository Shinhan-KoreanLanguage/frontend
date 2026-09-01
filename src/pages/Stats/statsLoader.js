import {
  getCompletionStats,
  getHomeSummary,
} from '@/api/homeApi.js'
import {
  getGrowthTrend,
  getWrongAnswerStats,
} from '@/api/statsApi.js'

const EMPTY_PROGRESS = {
  completed: 0,
  incomplete: 0,
  needsReview: 0,
  overallRate: 0,
}

function createAccuracyHistory(growthTrend) {
  return growthTrend.points.map((point, index) => ({
    label: `${index + 1}주`,
    periodStart: point.periodStart,
    rate: point.hasRecord ? point.averageAccuracy : null,
  }))
}

function isValidCompletionDetails(completion) {
  return (
    completion &&
    typeof completion.overallRate === 'number' &&
    typeof completion.totalContentCount === 'number' &&
    typeof completion.passedContentCount === 'number' &&
    Array.isArray(completion.categories)
  )
}

function createLearningProgress(completion, wrongAnswers) {
  const completed = completion.passedContentCount
  const needsReview = wrongAnswers.length
  const incomplete = Math.max(
    completion.totalContentCount - completed - needsReview,
    0,
  )

  return {
    completed,
    incomplete,
    needsReview,
    overallRate: completion.overallRate,
  }
}

function getResultValue(result) {
  return result.status === 'fulfilled' ? result.value : null
}

function getResultErrorMessage(result, fallbackMessage) {
  if (result.status === 'fulfilled') {
    return ''
  }

  return result.reason instanceof Error
    ? result.reason.message
    : fallbackMessage
}

function throwIfStatsRequestWasAborted(results) {
  const abortedResult = results.find(
    (result) =>
      result.status === 'rejected' &&
      result.reason instanceof Error &&
      result.reason.name === 'AbortError',
  )

  if (abortedResult) {
    throw abortedResult.reason
  }
}

export async function statsLoader({ request }) {
  const results = await Promise.allSettled([
    getHomeSummary({ signal: request.signal }),
    getCompletionStats({ signal: request.signal }),
    getGrowthTrend({
      count: 7,
      period: 'WEEK',
      signal: request.signal,
    }),
    getWrongAnswerStats({ signal: request.signal }),
  ])

  throwIfStatsRequestWasAborted(results)

  const [summaryResult, completionResult, growthResult, wrongAnswerResult] =
    results
  const summary = getResultValue(summaryResult)
  const completionResponse = getResultValue(completionResult)
  const completion = isValidCompletionDetails(completionResponse)
    ? completionResponse
    : null
  const growthTrend = getResultValue(growthResult)
  const wrongAnswers = getResultValue(wrongAnswerResult)
  const completionError = completion
    ? ''
    : completionResult.status === 'fulfilled'
      ? '학습 완료율 응답이 올바르지 않습니다.'
      : getResultErrorMessage(
          completionResult,
          '학습 완료율을 불러오지 못했습니다.',
        )
  const progressError =
    completionError ||
    getResultErrorMessage(
      wrongAnswerResult,
      '재학습 정보를 불러오지 못했습니다.',
    )
  const canCreateProgress = completion !== null && wrongAnswers !== null

  return {
    stats: {
      learnedWordCount: summary?.learnedWordCount ?? 0,
      practicedSentenceCount: summary?.practicedSentenceCount ?? 0,
      accuracyHistory: growthTrend
        ? createAccuracyHistory(growthTrend)
        : [],
      learningProgress: canCreateProgress
        ? createLearningProgress(completion, wrongAnswers)
        : EMPTY_PROGRESS,
      mostIncorrect: wrongAnswers ? wrongAnswers.slice(0, 6) : [],
    },
    errors: {
      summary: getResultErrorMessage(
        summaryResult,
        '학습 현황을 불러오지 못했습니다.',
      ),
      accuracy: getResultErrorMessage(
        growthResult,
        '정확도 기록을 불러오지 못했습니다.',
      ),
      progress: progressError,
      wrongAnswers: getResultErrorMessage(
        wrongAnswerResult,
        '최다 오답 목록을 불러오지 못했습니다.',
      ),
    },
  }
}
