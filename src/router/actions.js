import { data, redirect } from 'react-router'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export function loginAction() {
  return redirect('/home')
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
