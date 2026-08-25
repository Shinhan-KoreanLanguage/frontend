import { useEffect, useState } from 'react'
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiEdit3,
  FiPlus,
  FiSearch,
  FiTrash2,
  FiX,
} from 'react-icons/fi'
import './AdminHome.css'

const ITEMS_PER_PAGE = 5
const DIFFICULTY_LABELS = {
  BEGINNER: '초급',
  INTERMEDIATE: '중급',
  ADVANCED: '상급',
}
const MOCK_CATEGORIES = [
  { categoryId: 1, categoryType: 'BASIC', categoryName: '단어 학습' },
  { categoryId: 2, categoryType: 'BASIC', categoryName: '문장 학습' },
  { categoryId: 3, categoryType: 'CULTURE', categoryName: '여행 회화' },
  { categoryId: 4, categoryType: 'CULTURE', categoryName: '일상 회화' },
  { categoryId: 5, categoryType: 'CULTURE', categoryName: '신조어 학습' },
]
const INITIAL_FORM_VALUES = {
  categoryId: '1',
  contentType: 'WORD',
  difficulty: 'BEGINNER',
  text: '',
  meaning: '',
  exampleSentence: '',
  pronunciationGuide: '',
  standardPronunciationText: '',
  nativePronunciation: '',
}
const AUDIO_EXTENSIONS = new Set(['mp3', 'wav', 'm4a'])
const VIDEO_EXTENSIONS = new Set(['mp4', 'webm', 'avi', 'mov'])

// TODO(API): GET /api/v1/admin/categories 연결 후 MOCK_CATEGORIES를 교체해야 함.
// categoryId=1만 Swagger 예시로 확인됐으며 2~5는 화면 테스트용 임시 ID임.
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
    categoryId: 2,
    categoryName: '문장 학습',
    contentType: 'SENTENCE',
    difficulty: 'INTERMEDIATE',
    text: '한복을 입어요',
    pronunciationGuide: '한-복-을 입-어-요 순서로 발음하세요.',
  },
  {
    learningContentId: 107,
    categoryId: 5,
    categoryName: '신조어 학습',
    contentType: 'WORD',
    difficulty: null,
    text: '맛점',
    pronunciationGuide: '맛-점 순서로 발음하세요.',
  },
  {
    learningContentId: 108,
    categoryId: 3,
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
    categoryId: 4,
    categoryName: '일상 회화',
    contentType: 'WORD',
    difficulty: null,
    text: '설날',
    pronunciationGuide: '설-날 순서로 발음하세요.',
  },
  {
    learningContentId: 111,
    categoryId: 3,
    categoryName: '여행 회화',
    contentType: 'SENTENCE',
    difficulty: null,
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
    categoryId: 5,
    categoryName: '신조어 학습',
    contentType: 'WORD',
    difficulty: null,
    text: '소확행',
    pronunciationGuide: '소-확-행 순서로 발음하세요.',
  },
  {
    learningContentId: 114,
    categoryId: 4,
    categoryName: '일상 회화',
    contentType: 'WORD',
    difficulty: null,
    text: '김장',
    pronunciationGuide: '김-장 순서로 발음하세요.',
  },
  {
    learningContentId: 115,
    categoryId: 3,
    categoryName: '여행 회화',
    contentType: 'SENTENCE',
    difficulty: null,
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
    categoryId: 5,
    categoryName: '신조어 학습',
    contentType: 'WORD',
    difficulty: null,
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
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [formValues, setFormValues] = useState(() => INITIAL_FORM_VALUES)
  const [audioFile, setAudioFile] = useState(null)
  const [videoFile, setVideoFile] = useState(null)
  const [formError, setFormError] = useState('')
  const selectedFormCategory = MOCK_CATEGORIES.find(
    (category) => category.categoryId === Number(formValues.categoryId),
  )
  const isCultureCategory = selectedFormCategory?.categoryType === 'CULTURE'

  useEffect(() => {
    if (!isCreateModalOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCreateModalOpen(false)
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isCreateModalOpen])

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

  const resetCreateForm = () => {
    setFormValues(INITIAL_FORM_VALUES)
    setAudioFile(null)
    setVideoFile(null)
    setFormError('')
  }

  const openCreateModal = () => {
    resetCreateForm()
    setIsCreateModalOpen(true)
  }

  const closeCreateModal = () => {
    setIsCreateModalOpen(false)
    resetCreateForm()
  }

  const handleFormChange = (event) => {
    const { name, value } = event.target

    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }))
  }

  const handleFormCategoryChange = (event) => {
    const categoryId = event.target.value
    const selectedCategory = MOCK_CATEGORIES.find(
      (category) => category.categoryId === Number(categoryId),
    )

    setFormValues((previousValues) => ({
      ...previousValues,
      categoryId,
      difficulty:
        selectedCategory?.categoryType === 'CULTURE'
          ? ''
          : previousValues.difficulty || 'BEGINNER',
    }))
  }

  const getFileExtension = (file) =>
    file?.name.split('.').pop()?.toLowerCase() ?? ''

  const validateCreateForm = () => {
    if (!formValues.categoryId || !formValues.text.trim()) {
      return '카테고리와 학습 텍스트를 입력해 주세요.'
    }

    if (!isCultureCategory && !formValues.difficulty) {
      return '공부용 학습 콘텐츠의 난이도를 선택해 주세요.'
    }

    if (!audioFile || !videoFile) {
      return '음성 파일과 영상 파일을 모두 선택해 주세요.'
    }

    if (!AUDIO_EXTENSIONS.has(getFileExtension(audioFile))) {
      return '음성 파일은 mp3, wav, m4a 형식만 등록할 수 있습니다.'
    }

    if (!VIDEO_EXTENSIONS.has(getFileExtension(videoFile))) {
      return '영상 파일은 mp4, webm, avi, mov 형식만 등록할 수 있습니다.'
    }

    return ''
  }

  const handleCreateSubmit = (event) => {
    event.preventDefault()

    const validationError = validateCreateForm()

    if (validationError) {
      setFormError(validationError)
      return
    }

    const categoryId = Number(formValues.categoryId)
    const category = MOCK_CATEGORIES.find(
      (item) => item.categoryId === categoryId,
    )
    const learningContentId =
      Math.max(...contents.map((content) => content.learningContentId), 0) + 1
    const newContent = {
      ...formValues,
      learningContentId,
      categoryId,
      categoryName: category?.categoryName ?? '',
      categoryType: category?.categoryType ?? '',
      difficulty:
        category?.categoryType === 'CULTURE'
          ? null
          : formValues.difficulty,
      text: formValues.text.trim(),
      meaning: formValues.meaning.trim(),
      exampleSentence: formValues.exampleSentence.trim(),
      pronunciationGuide: formValues.pronunciationGuide.trim(),
      standardPronunciationText:
        formValues.standardPronunciationText.trim(),
      nativePronunciation: formValues.nativePronunciation.trim(),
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

      {isCreateModalOpen && (
        <div
          className="admin-home__modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCreateModal()
            }
          }}
        >
          <div
            aria-labelledby="create-content-title"
            aria-modal="true"
            className="admin-home__modal"
            role="dialog"
          >
            <div className="admin-home__modal-header">
              <h2 id="create-content-title">새 학습 콘텐츠 추가</h2>
              <button
                aria-label="추가 창 닫기"
                className="admin-home__modal-close"
                onClick={closeCreateModal}
                type="button"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <form className="admin-home__modal-form" onSubmit={handleCreateSubmit}>
              <div className="admin-home__form-grid">
                <label className="admin-home__form-field">
                  <span>카테고리 *</span>
                  <select
                    name="categoryId"
                    onChange={handleFormCategoryChange}
                    required
                    value={formValues.categoryId}
                  >
                    <optgroup label="공부용 학습">
                      {MOCK_CATEGORIES.filter(
                        (category) => category.categoryType === 'BASIC',
                      ).map((category) => (
                        <option
                          key={category.categoryId}
                          value={category.categoryId}
                        >
                          {category.categoryName}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="문화 학습">
                      {MOCK_CATEGORIES.filter(
                        (category) => category.categoryType === 'CULTURE',
                      ).map((category) => (
                        <option
                          key={category.categoryId}
                          value={category.categoryId}
                        >
                          {category.categoryName}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </label>

                <label className="admin-home__form-field">
                  <span>콘텐츠 유형 *</span>
                  <select
                    name="contentType"
                    onChange={handleFormChange}
                    required
                    value={formValues.contentType}
                  >
                    <option value="SYLLABLE">음절</option>
                    <option value="WORD">단어</option>
                    <option value="SENTENCE">문장</option>
                  </select>
                </label>

                <label className="admin-home__form-field">
                  <span>
                    난이도 {isCultureCategory ? '(해당 없음)' : '*'}
                  </span>
                  <select
                    disabled={isCultureCategory}
                    name="difficulty"
                    onChange={handleFormChange}
                    required={!isCultureCategory}
                    value={formValues.difficulty}
                  >
                    {isCultureCategory ? (
                      <option value="">해당 없음</option>
                    ) : (
                      <>
                        <option value="BEGINNER">초급</option>
                        <option value="INTERMEDIATE">중급</option>
                        <option value="ADVANCED">상급</option>
                      </>
                    )}
                  </select>
                </label>

                <label className="admin-home__form-field admin-home__form-field--wide">
                  <span>학습 텍스트 *</span>
                  <input
                    name="text"
                    onChange={handleFormChange}
                    placeholder="학습할 한국어 텍스트를 입력하세요."
                    required
                    value={formValues.text}
                  />
                </label>

                <label className="admin-home__form-field">
                  <span>의미</span>
                  <input
                    name="meaning"
                    onChange={handleFormChange}
                    placeholder="텍스트의 의미"
                    value={formValues.meaning}
                  />
                </label>

                <label className="admin-home__form-field">
                  <span>표준 발음 표기</span>
                  <input
                    name="standardPronunciationText"
                    onChange={handleFormChange}
                    placeholder="예: [사과]"
                    value={formValues.standardPronunciationText}
                  />
                </label>

                <label className="admin-home__form-field admin-home__form-field--wide">
                  <span>예문</span>
                  <input
                    name="exampleSentence"
                    onChange={handleFormChange}
                    placeholder="학습 텍스트가 포함된 예문"
                    value={formValues.exampleSentence}
                  />
                </label>

                <label className="admin-home__form-field admin-home__form-field--wide">
                  <span>발음 가이드</span>
                  <textarea
                    name="pronunciationGuide"
                    onChange={handleFormChange}
                    placeholder="학습자를 위한 발음 방법을 입력하세요."
                    rows="2"
                    value={formValues.pronunciationGuide}
                  />
                </label>

                <label className="admin-home__form-field admin-home__form-field--wide">
                  <span>원어민 발음 표기</span>
                  <input
                    name="nativePronunciation"
                    onChange={handleFormChange}
                    placeholder="예: sa-gwa"
                    value={formValues.nativePronunciation}
                  />
                </label>

                <label className="admin-home__form-field">
                  <span>원어민 음성 파일 *</span>
                  <input
                    accept=".mp3,.wav,.m4a,audio/mpeg,audio/wav,audio/mp4"
                    onChange={(event) => {
                      setAudioFile(event.target.files?.[0] ?? null)
                      setFormError('')
                    }}
                    required
                    type="file"
                  />
                  <small>mp3, wav, m4a</small>
                </label>

                <label className="admin-home__form-field">
                  <span>원어민 영상 파일 *</span>
                  <input
                    accept=".mp4,.webm,.avi,.mov,video/mp4,video/webm,video/quicktime"
                    onChange={(event) => {
                      setVideoFile(event.target.files?.[0] ?? null)
                      setFormError('')
                    }}
                    required
                    type="file"
                  />
                  <small>mp4, webm, avi, mov</small>
                </label>
              </div>

              {formError && (
                <p className="admin-home__form-error" role="alert">
                  {formError}
                </p>
              )}

              <div className="admin-home__modal-actions">
                <button
                  className="admin-home__modal-cancel"
                  onClick={closeCreateModal}
                  type="button"
                >
                  취소
                </button>
                <button className="admin-home__modal-submit" type="submit">
                  <FiPlus aria-hidden="true" />
                  콘텐츠 등록
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}

export default AdminHome
