import { apiClient } from './apiClient.js'

const CONTENT_TYPES = new Set(['SYLLABLE', 'WORD', 'SENTENCE'])
const SUMMARY_KEYS = [
  'totalCount',
  'wordCount',
  'sentenceCount',
  'solvedCount',
  'accuracy80Plus',
  'accuracy60To79',
  'accuracy40To59',
  'accuracyBelow40',
]

export class WrongAnswerApiError extends Error {
  constructor(message, { code = null, status = 500 } = {}) {
    super(message)
    this.name = 'WrongAnswerApiError'
    this.code = code
    this.status = status
  }
}

async function parseApiResponse(response, fallbackMessage) {
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new WrongAnswerApiError(
      responseBody?.error?.message ?? fallbackMessage,
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  return responseBody?.data
}

function isValidWrongAnswer(item) {
  return (
    item &&
    Number.isInteger(item.wrongId) &&
    Number.isInteger(item.contentId) &&
    CONTENT_TYPES.has(item.contentType) &&
    typeof item.text === 'string' &&
    Number.isInteger(item.wrongCount) &&
    (item.lastAccuracy === null || Number.isFinite(item.lastAccuracy)) &&
    typeof item.solved === 'boolean' &&
    typeof item.lastAttemptedAt === 'string'
  )
}

function isValidWrongAnswerPage(data) {
  return (
    data &&
    Array.isArray(data.content) &&
    data.content.every(isValidWrongAnswer) &&
    Number.isInteger(data.page) &&
    Number.isInteger(data.size) &&
    Number.isInteger(data.totalElements) &&
    Number.isInteger(data.totalPages) &&
    typeof data.hasNext === 'boolean'
  )
}

function isValidWrongAnswerSummary(summary) {
  return (
    summary &&
    SUMMARY_KEYS.every(
      (key) => Number.isInteger(summary[key]) && summary[key] >= 0,
    )
  )
}

export async function getWrongAnswers(
  {
    tab = 'ALL',
    solved = false,
    categoryId,
    difficulty,
    keyword,
    page = 0,
    size = 20,
    sort = 'lastAttemptedAt,desc',
  } = {},
  { signal } = {},
) {
  const searchParams = new URLSearchParams()

  if (tab) searchParams.set('tab', tab)
  if (typeof solved === 'boolean') {
    searchParams.set('solved', String(solved))
  }
  if (categoryId) {
    searchParams.set('categoryId', String(categoryId))
  }
  if (difficulty) {
    searchParams.set('difficulty', difficulty)
  }
  if (keyword?.trim()) {
    searchParams.set('keyword', keyword.trim())
  }

  searchParams.set('page', String(page))
  searchParams.set('size', String(size))
  searchParams.append('sort', sort)

  let response

  try {
    response = await apiClient(
      `/api/v1/wrong-answers?${searchParams.toString()}`,
      { signal },
    )
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }

    throw new WrongAnswerApiError('오답 서버에 연결할 수 없습니다.', {
      code: 'NETWORK_ERROR',
      status: 503,
    })
  }

  const data = await parseApiResponse(
    response,
    '오답 목록을 불러오지 못했습니다.',
  )

  if (!isValidWrongAnswerPage(data)) {
    throw new WrongAnswerApiError('오답 목록 응답이 올바르지 않습니다.', {
      code: 'INVALID_WRONG_ANSWER_RESPONSE',
      status: 502,
    })
  }

  return data
}

export async function getAllWrongAnswers(params = {}, { signal } = {}) {
  const items = []
  const size = 100
  let page = 0
  let hasNext = true

  while (hasNext) {
    const pageData = await getWrongAnswers(
      { ...params, page, size },
      { signal },
    )

    items.push(...pageData.content)
    page += 1
    hasNext = pageData.hasNext && page < pageData.totalPages
  }

  return items
}

export async function getWrongAnswerSummary({ signal } = {}) {
  const response = await apiClient('/api/v1/wrong-answers/summary', {
    signal,
  })
  const summary = await parseApiResponse(
    response,
    '오답 요약을 불러오지 못했습니다.',
  )

  if (!isValidWrongAnswerSummary(summary)) {
    throw new WrongAnswerApiError(
      '오답 요약 응답이 올바르지 않습니다.',
      {
        code: 'INVALID_WRONG_ANSWER_SUMMARY_RESPONSE',
        status: 502,
      },
    )
  }

  return summary
}
