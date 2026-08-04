import { redirect } from 'react-router'
import {
  getAccessToken,
  removeAccessToken,
  setAccessToken,
} from '@/auth/accessTokenStore.js'
import { reissueTokens } from '@/auth/reissueTokens.js'
import {
  getRefreshToken,
  removeRefreshToken,
  setRefreshToken,
} from '@/auth/refreshTokenStorage.js'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
const supportedProviders = new Set(['google', 'facebook'])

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
      setRefreshToken(refreshToken)
      setAccessToken(accessToken)
    } catch {
      removeAccessToken()
      removeRefreshToken()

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
    return redirect('/home')
  }

  if (!getRefreshToken()) {
    return null
  }

  try {
    await reissueTokens()
    return redirect('/home')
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
