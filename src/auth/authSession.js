import {
  removeAccessToken,
  setAccessToken,
} from './accessTokenStore.js'
import {
  removeRefreshToken,
  setRefreshToken,
} from './refreshTokenStorage.js'

const AUTH_CHANNEL_NAME = 'seoyun.auth'
const SESSION_EXPIRED_MESSAGE = 'session-expired'
const LOGIN_PATH = '/login'

let authChannel = null

function redirectToLogin() {
  if (
    typeof window === 'undefined' ||
    window.location.pathname === LOGIN_PATH
  ) {
    return
  }

  window.location.replace(LOGIN_PATH)
}

function handleExpiredSession() {
  clearAuthTokens()
  redirectToLogin()
}

if (typeof BroadcastChannel !== 'undefined') {
  authChannel = new BroadcastChannel(AUTH_CHANNEL_NAME)
  authChannel.addEventListener('message', ({ data }) => {
    if (data === SESSION_EXPIRED_MESSAGE) {
      handleExpiredSession()
    }
  })
}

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

export function expireAuthSession() {
  clearAuthTokens()
  authChannel?.postMessage(SESSION_EXPIRED_MESSAGE)
  redirectToLogin()
}
