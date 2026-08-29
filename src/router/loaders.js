import { redirect } from 'react-router'
import {
  getCompletionStats,
  getHomeSummary,
  getMonthlyAttendance,
} from '@/api/homeApi.js'
import { getCurrentUser, UserApiError } from '@/api/userApi.js'
import { getAccessToken } from '@/auth/accessTokenStore.js'
import { clearAuthTokens, setAuthTokens } from '@/auth/authSession.js'
import { reissueTokens } from '@/auth/reissueTokens.js'
import { getRefreshToken } from '@/auth/refreshTokenStorage.js'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
const supportedProviders = new Set(['google', 'facebook'])

function handleCurrentUserError(error) {
  if (error instanceof Error && error.name === 'AbortError') {
    throw error
  }

  if (
    error instanceof UserApiError &&
    (error.status === 401 || error.status === 404)
  ) {
    clearAuthTokens()
    return redirect('/login')
  }

  throw error
}

function getCallbackError({
  code,
  oauthError,
  oauthErrorDescription,
  provider,
}) {
  if (!API_BASE_URL) {
    return 'API 주소가 설정되지 않았습니다.'
  }

  if (!provider || !supportedProviders.has(provider)) {
    return '지원하지 않는 소셜 로그인 제공자입니다.'
  }

  if (oauthError) {
    return oauthErrorDescription ?? '소셜 로그인이 취소되었습니다.'
  }

  if (!code) {
    return '로그인 인증 코드가 없습니다.'
  }

  return null
}

async function exchangeSocialLoginCode(provider, code, signal) {
  const loginUrl = new URL(
    `/api/v1/auth/social/${provider}`,
    API_BASE_URL,
  )

  try {
    const response = await fetch(loginUrl, {
      method: 'POST',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code }),
      signal,
    })
    const responseBody = await response.json().catch(() => null)

    if (!response.ok || responseBody?.success === false) {
      return {
        errorMessage:
          responseBody?.error?.message ?? '소셜 로그인에 실패했습니다.',
        status: 'error',
      }
    }

    const accessToken = responseBody?.data?.accessToken
    const refreshToken = responseBody?.data?.refreshToken

    if (
      typeof accessToken !== 'string' ||
      accessToken.length === 0 ||
      typeof refreshToken !== 'string' ||
      refreshToken.length === 0
    ) {
      return {
        errorMessage: '로그인 토큰 응답이 올바르지 않습니다.',
        status: 'error',
      }
    }

    try {
      setAuthTokens({ accessToken, refreshToken })
    } catch {
      return {
        errorMessage: '로그인 정보를 저장할 수 없습니다.',
        status: 'error',
      }
    }

    return { status: 'success' }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }

    return {
      errorMessage: '로그인 서버에 연결할 수 없습니다.',
      status: 'error',
    }
  }
}

export function oauthCallbackLoader({ params, request }) {
  const callbackUrl = new URL(request.url)
  const provider = params.provider?.toLowerCase()
  const code = callbackUrl.searchParams.get('code')
  const oauthError = callbackUrl.searchParams.get('error')
  const oauthErrorDescription = callbackUrl.searchParams.get('error_description')
  const callbackError = getCallbackError({
    code,
    oauthError,
    oauthErrorDescription,
    provider,
  })

  if (callbackError) {
    return {
      loginResult: {
        errorMessage: callbackError,
        status: 'error',
      },
    }
  }

  return {
    loginResult: exchangeSocialLoginCode(provider, code, request.signal),
  }
}

export async function publicOnlyLoader() {
  if (getAccessToken()) {
    return redirect('/dashboard')
  }

  if (!getRefreshToken()) {
    return null
  }

  try {
    await reissueTokens()
    return redirect('/dashboard')
  } catch {
    return null
  }
}

export async function protectedRouteLoader() {
  if (getAccessToken()) {
    return null
  }

  if (!getRefreshToken()) {
    return redirect('/login')
  }

  try {
    await reissueTokens()
    return null
  } catch {
    return redirect('/login')
  }
}

function getHomeAttendanceMonths(now = new Date()) {
  const currentMonth = {
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  }
  const previousMonthDate = new Date(
    currentMonth.year,
    currentMonth.month - 2,
    1,
  )

  return [
    {
      month: previousMonthDate.getMonth() + 1,
      year: previousMonthDate.getFullYear(),
    },
    currentMonth,
  ]
}

export async function homeLoader({ request }) {
  const attendanceMonths = getHomeAttendanceMonths()
  const [summaryResult, completionResult, ...attendanceResults] =
    await Promise.allSettled([
      getHomeSummary({ signal: request.signal }),
      getCompletionStats({ signal: request.signal }),
      ...attendanceMonths.map(({ month, year }) =>
        getMonthlyAttendance({ month, signal: request.signal, year }),
      ),
    ])

  const abortedResult = [
    summaryResult,
    completionResult,
    ...attendanceResults,
  ].find((result) => (
    result.status === 'rejected' &&
    result.reason instanceof Error &&
    result.reason.name === 'AbortError'
  ))

  if (abortedResult) {
    throw abortedResult.reason
  }

  return {
    attendanceMonths: attendanceResults.map((result, index) => (
      result.status === 'fulfilled'
        ? result.value
        : {
            ...attendanceMonths[index],
            attendedDates: [],
            attendedDayCount: 0,
          }
    )),
    completionRate:
      completionResult.status === 'fulfilled'
        ? completionResult.value.overallRate
        : 0,
    homeSummary:
      summaryResult.status === 'fulfilled'
        ? summaryResult.value
        : {
            learnedWordCount: 0,
            practicedSentenceCount: 0,
          },
  }
}

export async function roleRedirectLoader({ request }) {
  try {
    const user = await getCurrentUser({ signal: request.signal })

    return redirect(user.role === 'ADMIN' ? '/admin' : '/home')
  } catch (error) {
    return handleCurrentUserError(error)
  }
}

export async function adminRouteLoader({ request }) {
  try {
    const user = await getCurrentUser({ signal: request.signal })

    if (user.role !== 'ADMIN') {
      return redirect('/home')
    }

    return user
  } catch (error) {
    return handleCurrentUserError(error)
  }
}
