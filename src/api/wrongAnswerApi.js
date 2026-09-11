import { apiClient } from './apiClient.js'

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

export async function getWrongAnswers(
  {
    tab = 'ALL',
    solved = false,
    categoryId,
    difficulty,
    keyword,
    page = 0,
    size = 20,
    sort = 'lastAttemptedAt,DESC',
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

  if (!data || !Array.isArray(data.content)) {
    throw new WrongAnswerApiError('오답 목록 응답이 올바르지 않습니다.', {
      code: 'INVALID_WRONG_ANSWER_RESPONSE',
      status: 502,
    })
  }

  return {
    content: data.content,
    page: data?.page ?? page,
    size: data?.size ?? size,
    totalElements: data?.totalElements ?? 0,
    totalPages: data?.totalPages ?? 0,
    hasNext: data?.hasNext ?? false,
  }
}
