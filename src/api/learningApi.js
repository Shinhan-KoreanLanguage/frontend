import { apiClient } from './apiClient.js'

export class LearningApiError extends Error {
  constructor(message, { code = null, status = 500 } = {}) {
    super(message)
    this.name = 'LearningApiError'
    this.code = code
    this.status = status
  }
}

function createQueryString(params) {
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value))
    }
  })

  return query.toString()
}

async function parseLearningResponse(response, fallbackMessage) {
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new LearningApiError(
      responseBody?.error?.message ?? fallbackMessage,
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  return responseBody?.data
}

export async function getLearningContents(params = {}, { signal } = {}) {
  const query = createQueryString(params)
  const endpoint = query ? `/api/v1/contents?${query}` : '/api/v1/contents'
  const response = await apiClient(endpoint, { signal })
  const data = await parseLearningResponse(
    response,
    '학습 콘텐츠를 불러오지 못했습니다.',
  )

  if (!data || !Array.isArray(data.content)) {
    throw new LearningApiError('학습 콘텐츠 응답이 올바르지 않습니다.', {
      code: 'INVALID_CONTENT_LIST_RESPONSE',
      status: 502,
    })
  }

  return data
}

export async function getLearningContent(contentId, { signal } = {}) {
  const response = await apiClient(`/api/v1/contents/${contentId}`, { signal })
  const data = await parseLearningResponse(
    response,
    '학습 콘텐츠를 불러오지 못했습니다.',
  )

  if (!data || typeof data.contentId !== 'number') {
    throw new LearningApiError('학습 콘텐츠 응답이 올바르지 않습니다.', {
      code: 'INVALID_CONTENT_RESPONSE',
      status: 502,
    })
  }

  return data
}
