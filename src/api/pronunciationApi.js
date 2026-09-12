import { apiClient } from './apiClient.js'

export class PronunciationApiError extends Error {
  constructor(message, { code = null, status = 500 } = {}) {
    super(message)
    this.name = 'PronunciationApiError'
    this.code = code
    this.status = status
  }
}

async function parsePronunciationResponse(response, fallbackMessage) {
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new PronunciationApiError(
      responseBody?.error?.message ?? fallbackMessage,
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  return responseBody?.data
}

export function parseJsonArray(value, isValidItem) {
  if (value === null || value === undefined || value === '') return []

  try {
    const parsedValue = typeof value === 'string' ? JSON.parse(value) : value
    return Array.isArray(parsedValue) ? parsedValue.filter(isValidItem) : []
  } catch {
    return []
  }
}

export function isPitchPoint(point) {
  return Number.isFinite(point?.time) && Number.isFinite(point?.pitch)
}

function isHighlightSegment(segment) {
  return Number.isFinite(segment?.start) && Number.isFinite(segment?.end)
}

export async function createPronunciationAttempt(
  contentId,
  { audio, durationMs, video },
  { signal } = {},
) {
  const formData = new FormData()
  formData.append('audio', audio)
  if (video) formData.append('video', video)

  const query = Number.isInteger(durationMs) && durationMs > 0
    ? `?durationMs=${durationMs}`
    : ''
  const response = await apiClient(
    `/api/v1/contents/${contentId}/attempts${query}`,
    {
      body: formData,
      method: 'POST',
      signal,
    },
  )
  const attemptId = await parsePronunciationResponse(
    response,
    '발음 분석 요청에 실패했습니다.',
  )

  if (!Number.isInteger(attemptId) || attemptId <= 0) {
    throw new PronunciationApiError('발음 분석 요청 응답이 올바르지 않습니다.', {
      code: 'INVALID_ATTEMPT_RESPONSE',
      status: 502,
    })
  }

  return attemptId
}

export async function getPronunciationAttempt(attemptId, { signal } = {}) {
  const response = await apiClient(`/api/v1/attempts/${attemptId}`, { signal })
  const result = await parsePronunciationResponse(
    response,
    '발음 분석 결과를 불러오지 못했습니다.',
  )

  if (!result || result.attemptId !== attemptId) {
    throw new PronunciationApiError('발음 분석 결과 응답이 올바르지 않습니다.', {
      code: 'INVALID_ATTEMPT_RESULT_RESPONSE',
      status: 502,
    })
  }

  return {
    ...result,
    feedbacks: Array.isArray(result.feedbacks)
      ? result.feedbacks.filter((item) => item && typeof item === 'object')
      : [],
    syllableScores: Array.isArray(result.syllableScores)
      ? result.syllableScores.filter((item) => item && typeof item === 'object')
      : [],
    nativePitchData: parseJsonArray(result.nativePitchData, isPitchPoint),
    pitchHighlightSegments: parseJsonArray(
      result.pitchHighlightSegments,
      isHighlightSegment,
    ),
    userPitchData: parseJsonArray(result.userPitchData, isPitchPoint),
  }
}
