import { useEffect, useState } from 'react'
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiEdit3,
  FiPlus,
  FiSearch,
  FiTrash2,
} from 'react-icons/fi'
import './AdminHome.css'
import ContentFormModal from './components/ContentFormModal.jsx'
import {
  DIFFICULTY_LABELS,
  ITEMS_PER_PAGE,
  getVisiblePageNumbers,
} from './adminContentData.js'
import {
  createAdminContent,
  deleteAdminContent,
  deleteAdminContents,
  getAdminCategories,
  getAdminContents,
  updateAdminContent,
} from '@/api/adminContentApi.js'

function AdminHome() {
  const [contents, setContents] = useState([])
  const [categories, setCategories] = useState([])
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true)
  const [categoryLoadError, setCategoryLoadError] = useState('')
  const [categoriesRefreshKey, setCategoriesRefreshKey] = useState(0)
  const [categoryId, setCategoryId] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [selectedIds, setSelectedIds] = useState(() => new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [contentsRefreshKey, setContentsRefreshKey] = useState(0)
  const [deletingId, setDeletingId] = useState(null)
  const [isBulkDeleting, setIsBulkDeleting] = useState(false)
  const [actionError, setActionError] = useState('')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingContent, setEditingContent] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCategories() {
      setIsCategoriesLoading(true)
      setCategoryLoadError('')

      try {
        const data = await getAdminCategories({
          signal: controller.signal,
        })

        setCategories(data)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setCategories([])
        setCategoryLoadError(
          error instanceof Error
            ? error.message
            : '카테고리를 불러오지 못했습니다.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsCategoriesLoading(false)
        }
      }
    }

    loadCategories()

    return () => controller.abort()
  }, [categoriesRefreshKey])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 300)

    return () => window.clearTimeout(timer)
  }, [searchTerm])

  useEffect(() => {
    const controller = new AbortController()

    async function loadContents() {
      setIsLoading(true)
      setLoadError('')

      try {
        const data = await getAdminContents(
          {
            categoryId,
            difficulty,
            keyword: debouncedSearchTerm,
            page: currentPage - 1,
            size: ITEMS_PER_PAGE,
            sort: 'contentId,DESC',
          },
          { signal: controller.signal },
        )

        setContents(Array.isArray(data?.content) ? data.content : [])
        setTotalPages(Math.max(data?.totalPages ?? 0, 1))
      } catch (error) {
        if (error.name !== 'AbortError') {
          setContents([])
          setTotalPages(1)
          setLoadError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadContents()

    return () => controller.abort()
  }, [
    categoryId,
    contentsRefreshKey,
    currentPage,
    debouncedSearchTerm,
    difficulty,
  ])

  const filteredIds = contents.map(
    (content) => content.learningContentId,
  )
  const areAllFilteredContentsSelected =
    filteredIds.length > 0 && filteredIds.every((id) => selectedIds.has(id))
  const isDeletePending = deletingId !== null || isBulkDeleting
  const areCategoriesReady =
    !isCategoriesLoading &&
    !categoryLoadError &&
    categories.length > 0
  const visiblePages = getVisiblePageNumbers(currentPage, totalPages)

  const handleCategoryChange = (event) => {
    setCategoryId(event.target.value)
    setSelectedIds(new Set())
    setCurrentPage(1)
  }

  const handleDifficultyChange = (event) => {
    setDifficulty(event.target.value)
    setSelectedIds(new Set())
    setCurrentPage(1)
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
    setSelectedIds(new Set())
    setCurrentPage(1)
  }

  const handleItemSelection = (contentId) => {
    setSelectedIds((previousIds) => {
      const nextIds = new Set(previousIds)

      if (nextIds.has(contentId)) {
        nextIds.delete(contentId)
      } else {
        nextIds.add(contentId)
      }

      return nextIds
    })
  }

  const updateSelection = (ids, shouldSelect) => {
    setSelectedIds((previousIds) => {
      const nextIds = new Set(previousIds)

      ids.forEach((id) => {
        if (shouldSelect) {
          nextIds.add(id)
        } else {
          nextIds.delete(id)
        }
      })

      return nextIds
    })
  }

  const handleFilteredSelection = () => {
    updateSelection(filteredIds, !areAllFilteredContentsSelected)
  }

  const handleSingleDelete = async (content) => {
    const isConfirmed = window.confirm(
      `"${content.text}" 콘텐츠를 삭제하시겠습니까?`,
    )

    if (!isConfirmed) {
      return
    }

    setDeletingId(content.learningContentId)
    setActionError('')

    try {
      await deleteAdminContent(content.learningContentId)
      setSelectedIds((previousIds) => {
        const nextIds = new Set(previousIds)
        nextIds.delete(content.learningContentId)
        return nextIds
      })

      if (contents.length === 1 && currentPage > 1) {
        setCurrentPage((page) => page - 1)
      } else {
        setContentsRefreshKey((key) => key + 1)
      }
    } catch (error) {
      setActionError(error.message)
    } finally {
      setDeletingId(null)
    }
  }

  const handleSelectedDelete = async () => {
    if (selectedIds.size === 0) {
      return
    }

    const contentIds = [...selectedIds]
    const selectedCurrentPageCount = contents.filter((content) =>
      selectedIds.has(content.learningContentId),
    ).length
    const isConfirmed = window.confirm(
      `현재 화면에 보이지 않는 선택 항목을 포함하여 총 ${contentIds.length}개 콘텐츠를 삭제하시겠습니까?`,
    )

    if (!isConfirmed) {
      return
    }

    setIsBulkDeleting(true)
    setActionError('')

    try {
      await deleteAdminContents(contentIds)
      setSelectedIds(new Set())

      if (
        contents.length > 0 &&
        selectedCurrentPageCount === contents.length &&
        currentPage > 1
      ) {
        setCurrentPage((page) => page - 1)
      } else {
        setContentsRefreshKey((key) => key + 1)
      }
    } catch (error) {
      setActionError(error.message)
    } finally {
      setIsBulkDeleting(false)
    }
  }

  const clearSelection = () => {
    setSelectedIds(new Set())
  }

  const openCreateModal = () => {
    if (!areCategoriesReady) {
      return
    }

    setIsCreateModalOpen(true)
  }

  const retryCategories = () => {
    setCategoriesRefreshKey((currentKey) => currentKey + 1)
  }

  const openEditModal = (content) => {
    setEditingContent(content)
  }

  const closeEditModal = () => {
    setEditingContent(null)
  }

  const closeCreateModal = () => {
    setIsCreateModalOpen(false)
  }

  const handleCreateSubmit = async (payload) => {
    await createAdminContent(payload)

    setCategoryId('')
    setDifficulty('')
    setSearchTerm('')
    setCurrentPage(1)
    setContentsRefreshKey((key) => key + 1)
    closeCreateModal()
  }

  const handleEditSubmit = async (payload) => {
    await updateAdminContent(
      editingContent.learningContentId,
      payload,
    )

    setContentsRefreshKey((key) => key + 1)
    closeEditModal()
  }

  return (
    <section className="admin-home page">
      <header className="admin-home__heading">
        <h1>단어 및 콘텐츠 관리</h1>
        <p>등록된 학습 콘텐츠를 확인하고, 선택하여 삭제하거나 새 콘텐츠를 추가하세요.</p>
      </header>

      <div className="admin-home__toolbar">
        <div className="admin-home__filters">
          <label className="admin-home__select-label">
            <span className="sr-only">카테고리 선택</span>
            <select
              disabled={isCategoriesLoading || categories.length === 0}
              onChange={handleCategoryChange}
              value={categoryId}
            >
              <option value="">카테고리 전체</option>
              {categories.map((category) => (
                <option key={category.categoryId} value={category.categoryId}>
                  {category.name}
                </option>
              ))}
            </select>
            <FiChevronDown
              aria-hidden="true"
              className="admin-home__select-icon"
            />
          </label>

          <label className="admin-home__select-label">
            <span className="sr-only">난이도 선택</span>
            <select
              onChange={handleDifficultyChange}
              value={difficulty}
            >
              <option value="">난이도 전체</option>
              <option value="BEGINNER">초급</option>
              <option value="INTERMEDIATE">중급</option>
              <option value="ADVANCED">상급</option>
            </select>
            <FiChevronDown
              aria-hidden="true"
              className="admin-home__select-icon"
            />
          </label>

          <label className="admin-home__search">
            <span className="sr-only">단어 또는 발음 검색</span>
            <input
              onChange={handleSearchChange}
              placeholder="단어 또는 발음 검색"
              type="search"
              value={searchTerm}
            />
            <FiSearch aria-hidden="true" />
          </label>
        </div>

        <button
          className="admin-home__add-button"
          disabled={!areCategoriesReady}
          onClick={openCreateModal}
          type="button"
        >
          <FiPlus aria-hidden="true" />
          새 콘텐츠 추가
        </button>
      </div>

      {isCategoriesLoading ? (
        <p className="admin-home__category-status" role="status">
          카테고리를 불러오는 중입니다.
        </p>
      ) : categoryLoadError ? (
        <div
          className="admin-home__category-status admin-home__category-status--error"
          role="alert"
        >
          <span>{categoryLoadError}</span>
          <button
            className="admin-home__category-retry"
            onClick={retryCategories}
            type="button"
          >
            다시 시도
          </button>
        </div>
      ) : categories.length === 0 ? (
        <p className="admin-home__category-status" role="status">
          등록 가능한 카테고리가 없습니다.
        </p>
      ) : null}

      <div className="admin-home__divider" />

      <div className="admin-home__selection-bar">
        <label className="admin-home__select-all">
          <input
            checked={areAllFilteredContentsSelected}
            disabled={filteredIds.length === 0 || isDeletePending}
            onChange={handleFilteredSelection}
            type="checkbox"
          />
          <span>전체 선택</span>
        </label>

        <div className="admin-home__selection-actions">
          {selectedIds.size > 0 && (
            <button
              className="admin-home__clear-selection"
              disabled={isDeletePending}
              onClick={clearSelection}
              type="button"
            >
              선택 초기화
            </button>
          )}
          <button
            className="admin-home__bulk-delete"
            disabled={selectedIds.size === 0 || isDeletePending}
            onClick={handleSelectedDelete}
            type="button"
          >
            <FiTrash2 aria-hidden="true" />
            {isBulkDeleting
              ? '삭제 중...'
              : `선택한 ${selectedIds.size}개 삭제`}
          </button>
        </div>
      </div>

      {actionError && (
        <p className="admin-home__action-error" role="alert">
          {actionError}
        </p>
      )}

      <div className="admin-home__table-wrap">
        <table className="admin-home__table">
          <thead>
            <tr>
              <th className="admin-home__checkbox-cell" scope="col">
                <span className="sr-only">선택</span>
              </th>
              <th scope="col">ID</th>
              <th scope="col">카테고리</th>
              <th scope="col">난이도</th>
              <th scope="col">단어(한국어)</th>
              <th scope="col">관리</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan="6">콘텐츠를 불러오는 중입니다.</td>
              </tr>
            ) : loadError ? (
              <tr>
                <td colSpan="6">{loadError}</td>
              </tr>
            ) : contents.length > 0 ? (
              contents.map((content) => (
                <tr key={content.learningContentId}>
                  <td className="admin-home__checkbox-cell">
                    <input
                      aria-label={`${content.text} 선택`}
                      checked={selectedIds.has(content.learningContentId)}
                      disabled={isDeletePending}
                      onChange={() =>
                        handleItemSelection(content.learningContentId)
                      }
                      type="checkbox"
                    />
                  </td>
                  <td>{content.learningContentId}</td>
                  <td>{content.categoryName}</td>
                  <td>{DIFFICULTY_LABELS[content.difficulty] ?? '-'}</td>
                  <td>{content.text}</td>
                  <td>
                    <div className="admin-home__row-actions">
                      <button
                        className="admin-home__edit-button"
                        disabled={isDeletePending}
                        onClick={() => openEditModal(content)}
                        type="button"
                      >
                        <FiEdit3 aria-hidden="true" />
                        수정
                      </button>
                      <button
                        className="admin-home__delete-button"
                        disabled={isDeletePending}
                        onClick={() => handleSingleDelete(content)}
                        type="button"
                      >
                        <FiTrash2 aria-hidden="true" />
                        {deletingId === content.learningContentId
                          ? '삭제 중...'
                          : '삭제'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">조건에 맞는 콘텐츠가 없습니다.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <nav aria-label="콘텐츠 목록 페이지" className="admin-home__pagination">
        <button
          aria-label="이전 페이지"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((page) => page - 1)}
          type="button"
        >
          <FiChevronLeft aria-hidden="true" />
        </button>
        {visiblePages.map((page) => (
          <button
            aria-current={page === currentPage ? 'page' : undefined}
            className={page === currentPage ? 'is-active' : ''}
            key={page}
            onClick={() => setCurrentPage(page)}
            type="button"
          >
            {page}
          </button>
        ))}
        <button
          aria-label="다음 페이지"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((page) => page + 1)}
          type="button"
        >
          <FiChevronRight aria-hidden="true" />
        </button>
      </nav>

      {isCreateModalOpen && (
        <ContentFormModal
          categories={categories}
          onClose={closeCreateModal}
          onSubmit={handleCreateSubmit}
        />
      )}

      {editingContent && (
        <ContentFormModal
          categories={categories}
          initialContent={editingContent}
          mode="edit"
          onClose={closeEditModal}
          onSubmit={handleEditSubmit}
        />
      )}
    </section>
  )
}

export default AdminHome
