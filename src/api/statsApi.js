import { apiClient } from './apiClient.js'

const SUPPORTED_PERIODS = new Set(['WEEK', 'MONTH'])

export class StatsApiError extends Error {
  constructor(message, { code = null, status = 500 } = {}) {
    super(message)
    this.name = 'StatsApiError'
    this.code = code
    this.status = status
  }
}

async function getResponseData(response, fallbackMessage) {
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new StatsApiError(responseBody?.error?.message ?? fallbackMessage, {
      code: responseBody?.error?.code ?? null,
      status: response.status,
    })
  }

  return responseBody?.data
}

function validateGrowthQuery(period, count) {
  if (
    !SUPPORTED_PERIODS.has(period) ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > 52
  ) {
    throw new StatsApiError('정확도 조회 기간이 올바르지 않습니다.', {
      code: 'INVALID_STATS_QUERY',
      status: 400,
    })
  }
}

function isValidGrowthPoint(point) {
  return (
    point &&
    typeof point.periodStart === 'string' &&
    typeof point.averageAccuracy === 'number' &&
    typeof point.hasRecord === 'boolean'
  )
}

export async function getGrowthTrend({
  count = 7,
  period = 'WEEK',
  signal,
} = {}) {
  validateGrowthQuery(period, count)

  const query = new URLSearchParams({
    count: String(count),
    period,
  })
  const response = await apiClient(`/api/v1/stats/growth?${query}`, {
    signal,
  })
  const growthTrend = await getResponseData(
    response,
    '정확도 성장 추이를 불러오지 못했습니다.',
  )

  if (
    !growthTrend ||
    growthTrend.period !== period ||
    !Array.isArray(growthTrend.points) ||
    !growthTrend.points.every(isValidGrowthPoint) ||
    !(
      growthTrend.growthRate === null ||
      typeof growthTrend.growthRate === 'number'
    )
  ) {
    throw new StatsApiError('정확도 성장 추이 응답이 올바르지 않습니다.', {
      code: 'INVALID_GROWTH_RESPONSE',
      status: 502,
    })
  }

  return growthTrend
}

function isValidWrongAnswer(item) {
  return (
    item &&
    typeof item.contentId === 'number' &&
    typeof item.text === 'string' &&
    typeof item.wrongCount === 'number'
  )
}

export async function getWrongAnswerStats({ signal } = {}) {
  const response = await apiClient('/api/v1/stats/wrong-answers', { signal })
  const wrongAnswers = await getResponseData(
    response,
    '최다 오답 목록을 불러오지 못했습니다.',
  )

  if (
    !Array.isArray(wrongAnswers) ||
    !wrongAnswers.every(isValidWrongAnswer)
  ) {
    throw new StatsApiError('최다 오답 목록 응답이 올바르지 않습니다.', {
      code: 'INVALID_WRONG_ANSWER_RESPONSE',
      status: 502,
    })
  }

  return wrongAnswers
}
