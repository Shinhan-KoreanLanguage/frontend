const REFRESH_TOKEN_KEY = 'seoyun.refreshToken'

export function getRefreshToken() {
  return sessionStorage.getItem(REFRESH_TOKEN_KEY)
}

export function setRefreshToken(refreshToken) {
  if (typeof refreshToken !== 'string' || refreshToken.length === 0) {
    throw new TypeError('유효한 Refresh Token이 필요합니다.')
  }

  sessionStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
}

export function removeRefreshToken() {
  sessionStorage.removeItem(REFRESH_TOKEN_KEY)
}
