import { useState } from 'react'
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
  INITIAL_CONTENTS,
  ITEMS_PER_PAGE,
  MOCK_CATEGORIES,
} from './adminContentData.js'

function AdminHome() {
  const [contents, setContents] = useState(() => INITIAL_CONTENTS)
  const [categoryName, setCategoryName] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIds, setSelectedIds] = useState(() => new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingContent, setEditingContent] = useState(null)

  const normalizedSearchTerm = searchTerm.trim().toLowerCase()
  const filteredContents = contents.filter((content) => {
    const matchesCategory =
      !categoryName || content.categoryName === categoryName
    const matchesDifficulty =
      !difficulty || content.difficulty === difficulty
    const matchesSearch =
      !normalizedSearchTerm ||
      content.text.toLowerCase().includes(normalizedSearchTerm) ||
      content.pronunciationGuide.toLowerCase().includes(normalizedSearchTerm)

    return matchesCategory && matchesDifficulty && matchesSearch
  })
  const totalPages = Math.max(
    1,
    Math.ceil(filteredContents.length / ITEMS_PER_PAGE),
  )
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedContents = filteredContents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  )
  const filteredIds = filteredContents.map(
    (content) => content.learningContentId,
  )
  const areAllFilteredContentsSelected =
    filteredIds.length > 0 && filteredIds.every((id) => selectedIds.has(id))

  const handleCategoryChange = (event) => {
    setCategoryName(event.target.value)
    setCurrentPage(1)
  }

  const handleDifficultyChange = (event) => {
    setDifficulty(event.target.value)
    setCurrentPage(1)
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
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

  const deleteContents = (contentIds) => {
    const idsToDelete = new Set(contentIds)
    const remainingFilteredCount = filteredContents.filter(
      (content) => !idsToDelete.has(content.learningContentId),
    ).length
    const lastAvailablePage = Math.max(
      1,
      Math.ceil(remainingFilteredCount / ITEMS_PER_PAGE),
    )

    setContents((previousContents) =>
      previousContents.filter(
        (content) => !idsToDelete.has(content.learningContentId),
      ),
    )
    setSelectedIds((previousIds) => {
      const nextIds = new Set(previousIds)

      contentIds.forEach((contentId) => nextIds.delete(contentId))

      return nextIds
    })
    setCurrentPage((page) => Math.min(page, lastAvailablePage))
  }

  const handleSingleDelete = (content) => {
    const isConfirmed = window.confirm(
      `"${content.text}" 콘텐츠를 삭제하시겠습니까?`,
    )

    if (!isConfirmed) {
      return
    }

    deleteContents([content.learningContentId])
  }

  const handleSelectedDelete = () => {
    if (selectedIds.size === 0) {
      return
    }

    const isConfirmed = window.confirm(
      `선택한 ${selectedIds.size}개 콘텐츠를 삭제하시겠습니까?`,
    )

    if (!isConfirmed) {
      return
    }

    deleteContents([...selectedIds])
  }

  const openCreateModal = () => {
    setIsCreateModalOpen(true)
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

  const handleCreateSubmit = ({ content: formValues }) => {
    const category = MOCK_CATEGORIES.find(
      (item) => item.categoryId === formValues.categoryId,
    )
    const learningContentId =
      Math.max(...contents.map((content) => content.learningContentId), 0) + 1
    const newContent = {
      ...formValues,
      learningContentId,
      categoryName: category?.categoryName ?? '',
      categoryType: category?.categoryType ?? '',
      answerAudioUrl: null,
      answerVideoUrl: null,
    }

    setContents((previousContents) => [newContent, ...previousContents])
    setCategoryName('')
    setDifficulty('')
    setSearchTerm('')
    setCurrentPage(1)
    closeCreateModal()
  }

  const handleEditSubmit = ({ content: formValues }) => {
    const category = MOCK_CATEGORIES.find(
      (item) => item.categoryId === formValues.categoryId,
    )

    setContents((previousContents) =>
      previousContents.map((content) =>
        content.learningContentId === editingContent.learningContentId
          ? {
              ...content,
              ...formValues,
              categoryName: category?.categoryName ?? '',
              categoryType: category?.categoryType ?? '',
            }
          : content,
      ),
    )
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
              onChange={handleCategoryChange}
              value={categoryName}
            >
              <option value="">카테고리 전체</option>
              <option value="단어 학습">단어 학습</option>
              <option value="문장 학습">문장 학습</option>
              <option value="여행 회화">여행 회화</option>
              <option value="일상 회화">일상 회화</option>
              <option value="신조어 학습">신조어 학습</option>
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
          onClick={openCreateModal}
          type="button"
        >
          <FiPlus aria-hidden="true" />
          새 콘텐츠 추가
        </button>
      </div>

      <div className="admin-home__divider" />

      <div className="admin-home__selection-bar">
        <label className="admin-home__select-all">
          <input
            checked={areAllFilteredContentsSelected}
            disabled={filteredIds.length === 0}
            onChange={handleFilteredSelection}
            type="checkbox"
          />
          <span>전체 선택</span>
        </label>

        <button
          className="admin-home__bulk-delete"
          disabled={selectedIds.size === 0}
          onClick={handleSelectedDelete}
          type="button"
        >
          <FiTrash2 aria-hidden="true" />
          선택한 {selectedIds.size}개 삭제
        </button>
      </div>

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
            {paginatedContents.length > 0 ? (
              paginatedContents.map((content) => (
                <tr key={content.learningContentId}>
                  <td className="admin-home__checkbox-cell">
                    <input
                      aria-label={`${content.text} 선택`}
                      checked={selectedIds.has(content.learningContentId)}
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
                        onClick={() => openEditModal(content)}
                        type="button"
                      >
                        <FiEdit3 aria-hidden="true" />
                        수정
                      </button>
                      <button
                        className="admin-home__delete-button"
                        onClick={() => handleSingleDelete(content)}
                        type="button"
                      >
                        <FiTrash2 aria-hidden="true" />
                        삭제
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
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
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
          onClose={closeCreateModal}
          onSubmit={handleCreateSubmit}
        />
      )}

      {editingContent && (
        <ContentFormModal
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
