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

export async function updateUserProfile(profileUpdates, { signal } = {}) {
  const response = await apiClient('/api/v1/users/me', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profileUpdates),
    signal,
  })
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new UserApiError(
      responseBody?.error?.message ??
        '사용자 정보를 수정하지 못했습니다.',
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  return responseBody?.data
}

export async function changeUserPassword(passwords, { signal } = {}) {
  const response = await apiClient('/api/v1/users/me/password', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(passwords),
    signal,
  })
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new UserApiError(
      responseBody?.error?.message ??
        '비밀번호를 변경하지 못했습니다.',
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  return responseBody?.data
}

export async function uploadUserProfileImage(profileImage, { signal } = {}) {
  const formData = new FormData()
  formData.append('image', profileImage)

  const response = await apiClient('/api/v1/users/me/profile-image', {
    method: 'POST',
    body: formData,
    signal,
  })
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new UserApiError(
      responseBody?.error?.message ??
        '프로필 이미지를 변경하지 못했습니다.',
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  const profileImageUrl = responseBody?.data

  if (typeof profileImageUrl !== 'string' || profileImageUrl.length === 0) {
    throw new UserApiError('프로필 이미지 응답이 올바르지 않습니다.', {
      code: 'INVALID_PROFILE_IMAGE_RESPONSE',
      status: 502,
    })
  }

  return profileImageUrl
}

export async function deleteCurrentUser({ signal } = {}) {
  const response = await apiClient('/api/v1/auth/me', {
    method: 'DELETE',
    signal,
  })
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new UserApiError(
      responseBody?.error?.message ??
        '회원 탈퇴에 실패했습니다.',
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  return responseBody?.data
}
