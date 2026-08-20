import { apiClient } from './apiClient.js'

export class HomeApiError extends Error {
  constructor(message, { code = null, status = 500 } = {}) {
    super(message)
    this.name = 'HomeApiError'
    this.code = code
    this.status = status
  }
}

export async function getHomeSummary({ signal } = {}) {
  const response = await apiClient('/api/v1/home/summary', { signal })
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new HomeApiError(
      responseBody?.error?.message ??
        '홈 학습 현황을 불러오지 못했습니다.',
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  const homeSummary = responseBody?.data

  if (
    !homeSummary ||
    typeof homeSummary.learnedWordCount !== 'number' ||
    typeof homeSummary.practicedSentenceCount !== 'number'
  ) {
    throw new HomeApiError('홈 학습 현황 응답이 올바르지 않습니다.', {
      code: 'INVALID_HOME_SUMMARY_RESPONSE',
      status: 502,
    })
  }

  return homeSummary
}
