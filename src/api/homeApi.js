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

export async function getCompletionStats({ signal } = {}) {
  const response = await apiClient('/api/v1/stats/completion', { signal })
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new HomeApiError(
      responseBody?.error?.message ?? '학습 완료율을 불러오지 못했습니다.',
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  const completionStats = responseBody?.data

  if (!completionStats || typeof completionStats.overallRate !== 'number') {
    throw new HomeApiError('학습 완료율 응답이 올바르지 않습니다.', {
      code: 'INVALID_COMPLETION_RESPONSE',
      status: 502,
    })
  }

  return completionStats
}

export async function getMonthlyAttendance({ month, signal, year }) {
  const query = new URLSearchParams({
    month: String(month),
    year: String(year),
  })
  const response = await apiClient(`/api/v1/stats/attendance?${query}`, {
    signal,
  })
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new HomeApiError(
      responseBody?.error?.message ?? '출석 정보를 불러오지 못했습니다.',
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  const attendance = responseBody?.data

  if (
    !attendance ||
    typeof attendance.year !== 'number' ||
    typeof attendance.month !== 'number' ||
    !Array.isArray(attendance.attendedDates) ||
    typeof attendance.attendedDayCount !== 'number'
  ) {
    throw new HomeApiError('출석 정보 응답이 올바르지 않습니다.', {
      code: 'INVALID_ATTENDANCE_RESPONSE',
      status: 502,
    })
  }

  return attendance
}
