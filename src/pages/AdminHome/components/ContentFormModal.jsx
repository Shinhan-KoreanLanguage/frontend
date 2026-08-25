import { useEffect, useState } from 'react'
import { FiPlus, FiX } from 'react-icons/fi'
import { MOCK_CATEGORIES } from '../adminContentData.js'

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

const createInitialFormValues = (content) => {
  if (!content) {
    return INITIAL_FORM_VALUES
  }

  return {
    categoryId: String(content.categoryId),
    contentType: content.contentType ?? 'WORD',
    difficulty: content.difficulty ?? '',
    text: content.text ?? '',
    meaning: content.meaning ?? '',
    exampleSentence: content.exampleSentence ?? '',
    pronunciationGuide: content.pronunciationGuide ?? '',
    standardPronunciationText: content.standardPronunciationText ?? '',
    nativePronunciation: content.nativePronunciation ?? '',
  }
}

function ContentFormModal({
  initialContent = null,
  mode = 'create',
  onClose,
  onSubmit,
}) {
  const isEditMode = mode === 'edit'
  const [formValues, setFormValues] = useState(() =>
    createInitialFormValues(initialContent),
  )
  const [audioFile, setAudioFile] = useState(null)
  const [videoFile, setVideoFile] = useState(null)
  const [formError, setFormError] = useState('')
  const selectedCategory = MOCK_CATEGORIES.find(
    (category) => category.categoryId === Number(formValues.categoryId),
  )
  const isCultureCategory = selectedCategory?.categoryType === 'CULTURE'

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }))
  }

  const handleCategoryChange = (event) => {
    const categoryId = event.target.value
    const category = MOCK_CATEGORIES.find(
      (item) => item.categoryId === Number(categoryId),
    )

    setFormValues((previousValues) => ({
      ...previousValues,
      categoryId,
      difficulty:
        category?.categoryType === 'CULTURE'
          ? ''
          : previousValues.difficulty || 'BEGINNER',
    }))
  }

  const getFileExtension = (file) =>
    file?.name.split('.').pop()?.toLowerCase() ?? ''

  const validateForm = () => {
    if (!formValues.categoryId || !formValues.text.trim()) {
      return '카테고리와 학습 텍스트를 입력해 주세요.'
    }
    if (!isCultureCategory && !formValues.difficulty) {
      return '공부용 학습 콘텐츠의 난이도를 선택해 주세요.'
    }
    if (!isEditMode && (!audioFile || !videoFile)) {
      return '음성 파일과 영상 파일을 모두 선택해 주세요.'
    }
    if (audioFile && !AUDIO_EXTENSIONS.has(getFileExtension(audioFile))) {
      return '음성 파일은 mp3, wav, m4a 형식만 등록할 수 있습니다.'
    }
    if (videoFile && !VIDEO_EXTENSIONS.has(getFileExtension(videoFile))) {
      return '영상 파일은 mp4, webm, avi, mov 형식만 등록할 수 있습니다.'
    }
    return ''
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationError = validateForm()

    if (validationError) {
      setFormError(validationError)
      return
    }

    onSubmit({
      content: {
        ...formValues,
        categoryId: Number(formValues.categoryId),
        // TODO(API): 백엔드에 문화 학습 difficulty=null 허용 여부 확인 필요.
        difficulty: isCultureCategory ? null : formValues.difficulty,
        text: formValues.text.trim(),
        meaning: formValues.meaning.trim(),
        exampleSentence: formValues.exampleSentence.trim(),
        pronunciationGuide: formValues.pronunciationGuide.trim(),
        standardPronunciationText:
          formValues.standardPronunciationText.trim(),
        nativePronunciation: formValues.nativePronunciation.trim(),
      },
      audioFile,
      videoFile,
    })
  }

  return (
    <div
      className="admin-home__modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        aria-labelledby="content-form-title"
        aria-modal="true"
        className="admin-home__modal"
        role="dialog"
      >
        <div className="admin-home__modal-header">
          <h2 id="content-form-title">
            {isEditMode ? '학습 콘텐츠 수정' : '새 학습 콘텐츠 추가'}
          </h2>
          <button
            aria-label={`${isEditMode ? '수정' : '추가'} 창 닫기`}
            className="admin-home__modal-close"
            onClick={onClose}
            type="button"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>

        <form className="admin-home__modal-form" onSubmit={handleSubmit}>
          <div className="admin-home__form-grid">
            <label className="admin-home__form-field">
              <span>카테고리 *</span>
              <select
                name="categoryId"
                onChange={handleCategoryChange}
                required
                value={formValues.categoryId}
              >
                <optgroup label="공부용 학습">
                  {MOCK_CATEGORIES.filter(
                    (category) => category.categoryType === 'BASIC',
                  ).map((category) => (
                    <option key={category.categoryId} value={category.categoryId}>
                      {category.categoryName}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="문화 학습">
                  {MOCK_CATEGORIES.filter(
                    (category) => category.categoryType === 'CULTURE',
                  ).map((category) => (
                    <option key={category.categoryId} value={category.categoryId}>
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
              <span>난이도 {isCultureCategory ? '(해당 없음)' : '*'}</span>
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
              <span>원어민 음성 파일 {isEditMode ? '(선택)' : '*'}</span>
              <input
                accept=".mp3,.wav,.m4a,audio/mpeg,audio/wav,audio/mp4"
                onChange={(event) => {
                  setAudioFile(event.target.files?.[0] ?? null)
                  setFormError('')
                }}
                required={!isEditMode}
                type="file"
              />
              <small>mp3, wav, m4a</small>
            </label>

            <label className="admin-home__form-field">
              <span>원어민 영상 파일 {isEditMode ? '(선택)' : '*'}</span>
              <input
                accept=".mp4,.webm,.avi,.mov,video/mp4,video/webm,video/quicktime"
                onChange={(event) => {
                  setVideoFile(event.target.files?.[0] ?? null)
                  setFormError('')
                }}
                required={!isEditMode}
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
              onClick={onClose}
              type="button"
            >
              취소
            </button>
            <button
              className="admin-home__modal-submit"
              type="submit"
            >
              <FiPlus aria-hidden="true" />
              {isEditMode ? '콘텐츠 수정' : '콘텐츠 등록'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContentFormModal
