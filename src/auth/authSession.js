import {
  removeAccessToken,
  setAccessToken,
} from './accessTokenStore.js'
import {
  removeRefreshToken,
  setRefreshToken,
} from './refreshTokenStorage.js'

export function setAuthTokens({ accessToken, refreshToken }) {
  try {
    setRefreshToken(refreshToken)
    setAccessToken(accessToken)
  } catch (error) {
    clearAuthTokens()
    throw error
  }
}

export function clearAuthTokens() {
  removeAccessToken()
  removeRefreshToken()
}
