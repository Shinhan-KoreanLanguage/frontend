export const ITEMS_PER_PAGE = 5
export const MAX_VISIBLE_PAGES = 5

export function getVisiblePageNumbers(currentPage, totalPages) {
  const visibleCount = Math.min(MAX_VISIBLE_PAGES, totalPages)
  const half = Math.floor(visibleCount / 2)
  const maxStart = Math.max(totalPages - visibleCount + 1, 1)
  const start = Math.min(Math.max(currentPage - half, 1), maxStart)

  return Array.from(
    { length: visibleCount },
    (_, index) => start + index,
  )
}

export const DIFFICULTY_LABELS = {
  BEGINNER: '초급',
  INTERMEDIATE: '중급',
  ADVANCED: '상급',
}
