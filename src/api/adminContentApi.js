import { apiClient } from './apiClient.js'

export class AdminContentApiError extends Error {
  constructor(message, { code = null, status = 500 } = {}) {
    super(message)
    this.name = 'AdminContentApiError'
    this.code = code
    this.status = status
  }
}

async function parseApiResponse(response, fallbackMessage) {
  const responseBody = await response.json().catch(() => null)

  if (!response.ok || responseBody?.success === false) {
    throw new AdminContentApiError(
      responseBody?.error?.message ?? fallbackMessage,
      {
        code: responseBody?.error?.code ?? null,
        status: response.status,
      },
    )
  }

  return responseBody?.data
}

function createContentFormData({ content, audioFile, videoFile }) {
  const formData = new FormData()

  formData.append(
    'content',
    new Blob([JSON.stringify(content)], { type: 'application/json' }),
  )

  if (audioFile) {
    formData.append('audioFile', audioFile)
  }

  if (videoFile) {
    formData.append('videoFile', videoFile)
  }

  return formData
}

export async function getAdminCategories({ signal } = {}) {
  const response = await apiClient('/api/v1/admin/categories', { signal })
  const data = await parseApiResponse(
    response,
    '카테고리를 불러오지 못했습니다.',
  )

  return Array.isArray(data) ? data : []
}

export async function getAdminContents(
  {
    categoryId,
    contentType,
    difficulty,
    keyword,
    page = 0,
    size = 20,
    sort = 'contentId,DESC',
  } = {},
  { signal } = {},
) {
  const searchParams = new URLSearchParams()

  if (categoryId) searchParams.set('categoryId', String(categoryId))
  if (contentType) searchParams.set('contentType', contentType)
  if (difficulty) searchParams.set('difficulty', difficulty)
  if (keyword?.trim()) searchParams.set('keyword', keyword.trim())

  searchParams.set('page', String(page))
  searchParams.set('size', String(size))
  searchParams.append('sort', sort)

  const response = await apiClient(
    `/api/v1/admin/contents?${searchParams.toString()}`,
    { signal },
  )

  return parseApiResponse(response, '콘텐츠 목록을 불러오지 못했습니다.')
}

export async function createAdminContent(payload) {
  const response = await apiClient('/api/v1/admin/contents', {
    method: 'POST',
    body: createContentFormData(payload),
  })

  return parseApiResponse(response, '콘텐츠를 등록하지 못했습니다.')
}

export async function updateAdminContent(contentId, payload) {
  const response = await apiClient(
    `/api/v1/admin/contents/${contentId}`,
    {
      method: 'PUT',
      body: createContentFormData(payload),
    },
  )

  return parseApiResponse(response, '콘텐츠를 수정하지 못했습니다.')
}

export async function deleteAdminContent(contentId) {
  const response = await apiClient(
    `/api/v1/admin/contents/${contentId}`,
    { method: 'DELETE' },
  )

  return parseApiResponse(response, '콘텐츠를 삭제하지 못했습니다.')
}

export async function deleteAdminContents(contentIds) {
  const searchParams = new URLSearchParams()
  searchParams.set('ids', contentIds.join(','))

  const response = await apiClient(
    `/api/v1/admin/contents?${searchParams.toString()}`,
    { method: 'DELETE' },
  )

  return parseApiResponse(
    response,
    '선택한 콘텐츠를 삭제하지 못했습니다.',
  )
}
