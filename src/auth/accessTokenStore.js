let accessToken = null

export function getAccessToken() {
  return accessToken
}

export function setAccessToken(nextAccessToken) {
  if (typeof nextAccessToken !== 'string' || nextAccessToken.length === 0) {
    throw new TypeError('유효한 Access Token이 필요합니다.')
  }

  accessToken = nextAccessToken
}

export function removeAccessToken() {
  accessToken = null
}
