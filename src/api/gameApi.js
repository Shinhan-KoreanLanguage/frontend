import { apiClient } from './apiClient.js'

export class GameApiError extends Error {
  constructor(message, { code = null, status = 500 } = {}) {
    super(message)
    this.name = 'GameApiError'
    this.code = code
    this.status = status
  }
}

async function parseGameResponse(response, fallbackMessage) {
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new GameApiError(responseBody?.error?.message ?? fallbackMessage, {
      code: responseBody?.error?.code ?? null,
      status: response.status,
    })
  }

  return responseBody?.data
}

export async function getTopRankings({ signal } = {}) {
  const response = await apiClient('/api/v1/rankings/top10', { signal })
  const rankings = await parseGameResponse(response, '랭킹을 불러오지 못했습니다.')
  return Array.isArray(rankings) ? rankings : []
}

export async function getMyRanking({ signal } = {}) {
  const response = await apiClient('/api/v1/rankings/me', { signal })
  return parseGameResponse(response, '내 기록을 불러오지 못했습니다.')
}

export async function startGame(categoryId, { signal } = {}) {
  const query = new URLSearchParams({ categoryId: String(categoryId) })
  const response = await apiClient(`/api/v1/games/start?${query}`, {
    method: 'POST',
    signal,
  })
  const game = await parseGameResponse(response, '게임을 시작하지 못했습니다.')

  if (!Number.isInteger(game?.gameResultId) || !Array.isArray(game.words)) {
    throw new GameApiError('게임 시작 응답이 올바르지 않습니다.', {
      code: 'INVALID_GAME_START_RESPONSE',
      status: 502,
    })
  }

  return game
}

export async function submitGameWord(
  gameResultId,
  { audio, wordId },
  { signal } = {},
) {
  const formData = new FormData()
  formData.append('audio', audio)
  const query = new URLSearchParams({ wordId: String(wordId) })
  const response = await apiClient(
    `/api/v1/games/${gameResultId}/words?${query}`,
    { body: formData, method: 'POST', signal },
  )
  return parseGameResponse(response, '발음을 판정하지 못했습니다.')
}

export async function finishGame(gameResultId, { signal } = {}) {
  const response = await apiClient(`/api/v1/games/${gameResultId}/finish`, {
    method: 'POST',
    signal,
  })
  return parseGameResponse(response, '게임을 종료하지 못했습니다.')
}
