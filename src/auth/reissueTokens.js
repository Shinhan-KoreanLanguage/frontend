import { removeAccessToken } from './accessTokenStore.js'
import { clearAuthTokens, setAuthTokens } from './authSession.js'
import { getRefreshToken } from './refreshTokenStorage.js'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
const EXPIRED_REFRESH_TOKEN_CODES = new Set([
  'REFRESH_TOKEN_EXPIRED',
  'REFRESH_TOKEN_INVALID',
])

let pendingReissueRequest = null

export class TokenReissueError extends Error {
  constructor(message, { code = null, isSessionExpired = false } = {}) {
    super(message)
    this.name = 'TokenReissueError'
    this.code = code
    this.isSessionExpired = isSessionExpired
  }
}

async function requestNewTokens() {
  const refreshToken = getRefreshToken()

  if (!refreshToken) {
    removeAccessToken()
    throw new TokenReissueError('저장된 Refresh Token이 없습니다.', {
      code: 'REFRESH_TOKEN_MISSING',
      isSessionExpired: true,
    })
  }

  if (!API_BASE_URL) {
    throw new TokenReissueError('API 주소가 설정되지 않았습니다.', {
      code: 'API_BASE_URL_MISSING',
    })
  }

  const reissueUrl = new URL('/api/v1/auth/reissue', API_BASE_URL)
  let response

  try {
    response = await fetch(reissueUrl, {
      method: 'POST',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    })
  } catch {
    removeAccessToken()
    throw new TokenReissueError('로그인 서버에 연결할 수 없습니다.', {
      code: 'NETWORK_ERROR',
    })
  }

  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    const errorCode = responseBody?.error?.code ?? null
    const isSessionExpired = EXPIRED_REFRESH_TOKEN_CODES.has(errorCode)

    if (isSessionExpired) {
      clearAuthTokens()
    } else {
      removeAccessToken()
    }

    throw new TokenReissueError(
      responseBody?.error?.message ?? '로그인 갱신에 실패했습니다.',
      { code: errorCode, isSessionExpired },
    )
  }

  const nextAccessToken = responseBody?.data?.accessToken
  const nextRefreshToken = responseBody?.data?.refreshToken

  if (
    typeof nextAccessToken !== 'string' ||
    nextAccessToken.length === 0 ||
    typeof nextRefreshToken !== 'string' ||
    nextRefreshToken.length === 0
  ) {
    clearAuthTokens()
    throw new TokenReissueError('토큰 재발급 응답이 올바르지 않습니다.', {
      code: 'INVALID_TOKEN_RESPONSE',
      isSessionExpired: true,
    })
  }

  try {
    setAuthTokens({
      accessToken: nextAccessToken,
      refreshToken: nextRefreshToken,
    })
  } catch {
    throw new TokenReissueError(
      '갱신된 로그인 정보를 저장할 수 없습니다.',
      {
        code: 'TOKEN_STORAGE_FAILED',
        isSessionExpired: true,
      },
    )
  }

  return nextAccessToken
}

export function reissueTokens() {
  if (!pendingReissueRequest) {
    pendingReissueRequest = requestNewTokens().finally(() => {
      pendingReissueRequest = null
    })
  }

  return pendingReissueRequest
}
