import {
  removeAccessToken,
  setAccessToken,
} from './accessTokenStore.js'
import {
  getRefreshToken,
  removeRefreshToken,
  setRefreshToken,
} from './refreshTokenStorage.js'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

let pendingReissueRequest = null

async function requestNewTokens() {
  const refreshToken = getRefreshToken()

  if (!refreshToken) {
    removeAccessToken()
    throw new Error('저장된 Refresh Token이 없습니다.')
  }

  if (!API_BASE_URL) {
    throw new Error('API 주소가 설정되지 않았습니다.')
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
    throw new Error('로그인 서버에 연결할 수 없습니다.')
  }

  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    removeAccessToken()
    removeRefreshToken()

    throw new Error(
      responseBody?.error?.message ?? '로그인 갱신에 실패했습니다.',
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
    removeAccessToken()
    removeRefreshToken()
    throw new Error('토큰 재발급 응답이 올바르지 않습니다.')
  }

  try {
    setRefreshToken(nextRefreshToken)
    setAccessToken(nextAccessToken)
  } catch {
    removeAccessToken()
    removeRefreshToken()
    throw new Error('갱신된 로그인 정보를 저장할 수 없습니다.')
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
