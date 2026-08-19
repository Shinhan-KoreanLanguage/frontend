import { apiClient } from './apiClient.js'

const USER_ROLES = new Set(['USER', 'ADMIN'])

export class UserApiError extends Error {
  constructor(message, { code = null, status = 500 } = {}) {
    super(message)
    this.name = 'UserApiError'
    this.code = code
    this.status = status
  }
}

export async function getCurrentUser({ signal } = {}) {
  const response = await apiClient('/api/v1/users/me', { signal })
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new UserApiError(
      responseBody?.error?.message ??
        '사용자 정보를 불러오지 못했습니다.',
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  const user = responseBody?.data

  if (!user || !USER_ROLES.has(user.role)) {
    throw new UserApiError('사용자 권한 정보가 올바르지 않습니다.', {
      code: 'INVALID_USER_ROLE',
      status: 502,
    })
  }

  return user
}
