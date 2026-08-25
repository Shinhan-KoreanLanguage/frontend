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

const ITEMS_PER_PAGE = 5
const DIFFICULTY_LABELS = {
  BEGINNER: '초급',
  INTERMEDIATE: '중급',
  ADVANCED: '상급',
}

// TODO(API): 카테고리 목록 조회 API가 명세에서 확인되지 않음.
// 현재 확인된 단어 학습(categoryId=1) 외 카테고리 ID는 백엔드 확인 후 적용해야 함.
const INITIAL_CONTENTS = [
  {
    learningContentId: 104,
    categoryId: 1,
    categoryName: '단어 학습',
    contentType: 'WORD',
    difficulty: 'BEGINNER',
    text: '고구마',
    meaning: 'sweet potato',
    exampleSentence: '고구마를 먹었어요.',
    pronunciationGuide: '고-구-마 순서로 발음하세요.',
    standardPronunciationText: '[고구마]',
    nativePronunciation: 'go-gu-ma',
    answerAudioUrl: null,
    answerVideoUrl: null,
  },
  {
    learningContentId: 106,
    categoryId: null,
    categoryName: '문화 학습',
    contentType: 'WORD',
    difficulty: 'INTERMEDIATE',
    text: '한복',
    pronunciationGuide: '한-복 순서로 발음하세요.',
  },
  {
    learningContentId: 107,
    categoryId: null,
    categoryName: '신조어 학습',
    contentType: 'WORD',
    difficulty: null,
    text: '맛점',
    pronunciationGuide: '맛-점 순서로 발음하세요.',
  },
  {
    learningContentId: 108,
    categoryId: null,
    categoryName: '여행 회화',
    contentType: 'SENTENCE',
    difficulty: null,
    text: '감사합니다',
    pronunciationGuide: '감-사-합-니-다 순서로 발음하세요.',
  },
  {
    learningContentId: 109,
    categoryId: 1,
    categoryName: '단어 학습',
    contentType: 'WORD',
    difficulty: 'ADVANCED',
    text: '고진감래',
    pronunciationGuide: '고-진-감-래 순서로 발음하세요.',
  },
  {
    learningContentId: 110,
    categoryId: null,
    categoryName: '문화 학습',
    contentType: 'WORD',
    difficulty: 'BEGINNER',
    text: '설날',
    pronunciationGuide: '설-날 순서로 발음하세요.',
  },
  {
    learningContentId: 111,
    categoryId: null,
    categoryName: '여행 회화',
    contentType: 'SENTENCE',
    difficulty: 'BEGINNER',
    text: '얼마예요?',
    pronunciationGuide: '얼-마-예-요 순서로 발음하세요.',
  },
  {
    learningContentId: 112,
    categoryId: 1,
    categoryName: '단어 학습',
    contentType: 'WORD',
    difficulty: 'INTERMEDIATE',
    text: '미세먼지',
    pronunciationGuide: '미-세-먼-지 순서로 발음하세요.',
  },
  {
    learningContentId: 113,
    categoryId: null,
    categoryName: '신조어 학습',
    contentType: 'WORD',
    difficulty: 'INTERMEDIATE',
    text: '소확행',
    pronunciationGuide: '소-확-행 순서로 발음하세요.',
  },
  {
    learningContentId: 114,
    categoryId: null,
    categoryName: '문화 학습',
    contentType: 'WORD',
    difficulty: 'ADVANCED',
    text: '김장',
    pronunciationGuide: '김-장 순서로 발음하세요.',
  },
  {
    learningContentId: 115,
    categoryId: null,
    categoryName: '여행 회화',
    contentType: 'SENTENCE',
    difficulty: 'INTERMEDIATE',
    text: '길을 잃었어요',
    pronunciationGuide: '길-을 잃-었-어-요 순서로 발음하세요.',
  },
  {
    learningContentId: 116,
    categoryId: 1,
    categoryName: '단어 학습',
    contentType: 'WORD',
    difficulty: 'BEGINNER',
    text: '무지개',
    pronunciationGuide: '무-지-개 순서로 발음하세요.',
  },
  {
    learningContentId: 117,
    categoryId: null,
    categoryName: '신조어 학습',
    contentType: 'WORD',
    difficulty: 'ADVANCED',
    text: '꾸안꾸',
    pronunciationGuide: '꾸-안-꾸 순서로 발음하세요.',
  },
]

function AdminHome() {
  const [contents, setContents] = useState(() => INITIAL_CONTENTS)
  const [categoryName, setCategoryName] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIds, setSelectedIds] = useState(() => new Set())
  const [currentPage, setCurrentPage] = useState(1)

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

  return (
    <section className="admin-home page">
      <header className="admin-home__heading">
        <h1>단어 및 콘텐츠 관리</h1>
        <p>등록된 단어 목록을 확인하고, 선택하여 삭제하거나 새 단어를 추가하세요.</p>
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
              <option value="문화 학습">문화 학습</option>
              <option value="신조어 학습">신조어 학습</option>
              <option value="여행 회화">여행 회화</option>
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

        <button className="admin-home__add-button" type="button">
          <FiPlus aria-hidden="true" />
          새 단어 추가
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
                      <button className="admin-home__edit-button" type="button">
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
    </section>
  )
}

export default AdminHome
