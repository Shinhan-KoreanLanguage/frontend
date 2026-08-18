import { getAccessToken } from '@/auth/accessTokenStore.js';
import { expireAuthSession } from '@/auth/authSession.js';
import { reissueTokens, TokenReissueError } from '@/auth/reissueTokens.js';
import { getRefreshToken } from '@/auth/refreshTokenStorage.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const TOKEN_EXPIRED_ERROR_CODE = 'TOKEN_EXPIRED';

function createApiUrl(endpoint) {
  if (!API_BASE_URL) {
    throw new Error('API 주소가 설정되지 않았습니다.');
  }

  return new URL(endpoint, API_BASE_URL);
}

function createApiRequest(endpoint, options) {
  const accessToken = getAccessToken();
  const headers = new Headers(options.headers);

  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  return new Request(createApiUrl(endpoint), {
    ...options,
    credentials: options.credentials ?? 'include',
    headers,
  });
}

async function isAccessTokenExpired(response) {
  if (response.status !== 401) {
    return false;
  }

  const responseBody = await response
    .clone()
    .json()
    .catch(() => null);

  return responseBody?.error?.code === TOKEN_EXPIRED_ERROR_CODE;
}

function createRetryRequest(request, accessToken) {
  const headers = new Headers(request.headers);

  headers.set('Authorization', `Bearer ${accessToken}`);

  return new Request(request, { headers });
}

async function reissueAccessToken() {
  try {
    return await reissueTokens();
  } catch (error) {
    if (error instanceof TokenReissueError && error.isSessionExpired) {
      expireAuthSession();
    }

    throw error;
  }
}

/** 사용 방법 예시 따라하면 됩니다
 * 인증이 필요한 API 요청에 사용, 토큰 첨부와 만료 시 재요청은 자동 처리
 *
 * GET: const response = await apiClient('/api/v1/users/me')
 * JSON 요청: await apiClient('/api/v1/users/me', {
 *   method: 'PATCH',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({ nickname: '새 이름' }),
 * })
 * 파일 업로드: body에 FormData를 전달하고 Content-Type은 직접 지정하지 않음
 * 로그인·회원가입처럼 인증이 필요 없는 요청은 일반 기존 fetch를 사용!
 */
export async function apiClient(endpoint, options = {}) {
  if (!getAccessToken() && getRefreshToken()) {
    await reissueAccessToken();
  }

  const request = createApiRequest(endpoint, options);
  const retrySource = request.clone();
  const response = await fetch(request);

  if (!(await isAccessTokenExpired(response)) || !getRefreshToken()) {
    return response;
  }

  const accessToken = await reissueAccessToken();

  return fetch(createRetryRequest(retrySource, accessToken));
}
