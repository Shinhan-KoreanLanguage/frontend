import { data, redirect } from 'react-router'
import { apiClient } from '@/api/apiClient.js'
import { getAccessToken } from '@/auth/accessTokenStore.js'
import { clearAuthTokens, setAuthTokens } from '@/auth/authSession.js'
import { getRefreshToken } from '@/auth/refreshTokenStorage.js'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export async function logoutAction({ request }) {
  const hasAuthSession = getAccessToken() || getRefreshToken()

  try {
    if (hasAuthSession) {
      await apiClient('/api/v1/auth/logout', {
        method: 'POST',
        signal: request.signal,
      })
    }
  } catch {
    // 로컬 토큰은 서버 연결 여부와 관계없이 제거합니다.
  } finally {
    clearAuthTokens()
  }

  return redirect('/login')
}

export async function loginAction({ request }) {
  if (!API_BASE_URL) {
    return data(
      { errorMessage: 'API 주소가 설정되지 않았습니다.' },
      { status: 500 },
    )
  }

  const formData = await request.formData()
  const loginUrl = new URL('/api/v1/auth/login', API_BASE_URL)
  let response

  try {
    response = await fetch(loginUrl, {
      method: 'POST',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.get('email'),
        password: formData.get('password'),
      }),
      signal: request.signal,
    })
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }

    return data(
      { errorMessage: '로그인 서버에 연결할 수 없습니다.' },
      { status: 503 },
    )
  }

  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    return data(
      {
        errorMessage:
          responseBody?.error?.message ?? '이메일 또는 비밀번호를 확인해 주세요.',
      },
      { status: response.ok ? 400 : response.status },
    )
  }

  const accessToken = responseBody?.data?.accessToken
  const refreshToken = responseBody?.data?.refreshToken

  if (
    typeof accessToken !== 'string' ||
    accessToken.length === 0 ||
    typeof refreshToken !== 'string' ||
    refreshToken.length === 0
  ) {
    return data(
      { errorMessage: '로그인 토큰 응답이 올바르지 않습니다.' },
      { status: 502 },
    )
  }

  try {
    setAuthTokens({ accessToken, refreshToken })
  } catch {
    return data(
      { errorMessage: '로그인 정보를 저장할 수 없습니다.' },
      { status: 500 },
    )
  }

  return redirect('/dashboard')
}

export async function signupAction({ request }) {
  if (!API_BASE_URL) {
    return data(
      { errorMessage: 'API 주소가 설정되지 않았습니다.' },
      { status: 500 },
    )
  }

  const formData = await request.formData()

  if (formData.get('terms') !== 'on') {
    return data(
      { errorMessage: '이용약관 및 개인정보처리방침에 동의해 주세요.' },
      { status: 400 },
    )
  }

  const signupUrl = new URL('/api/v1/auth/signup', API_BASE_URL)
  let response

  try {
    response = await fetch(signupUrl, {
      method: 'POST',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.get('email'),
        nativeLanguage: formData.get('nativeLanguage'),
        nickname: formData.get('nickname'),
        password: formData.get('password'),
      }),
      signal: request.signal,
    })
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }

    return data(
      { errorMessage: '회원가입 서버에 연결할 수 없습니다.' },
      { status: 503 },
    )
  }

  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    return data(
      {
        errorMessage:
          responseBody?.error?.message ?? '회원가입에 실패했습니다.',
      },
      { status: response.ok ? 400 : response.status },
    )
  }

  return redirect('/login')
}
