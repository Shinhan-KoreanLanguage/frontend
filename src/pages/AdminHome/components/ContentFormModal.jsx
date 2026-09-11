import { useEffect, useState } from 'react'
import { FiPlus, FiX } from 'react-icons/fi'

const TRANSLATION_LANGUAGES = [
  { code: 'KR', label: '한국어' },
  { code: 'EN', label: '영어' },
  { code: 'JP', label: '일본어' },
  { code: 'CN', label: '중국어' },
]

const AUDIO_EXTENSIONS = new Set(['mp3', 'wav', 'm4a'])
const VIDEO_EXTENSIONS = new Set(['mp4', 'webm', 'avi', 'mov'])

const createEmptyTranslations = () =>
  Object.fromEntries(
    TRANSLATION_LANGUAGES.map(({ code }) => [
      code,
      {
        meaning: '',
        pronunciationGuide: '',
        nativePronunciation: '',
      },
    ]),
  )

const createInitialFormValues = (content, categories) => {
  const translations = createEmptyTranslations()

  content?.translations?.forEach((translation) => {
    if (!translations[translation.language]) {
      return
    }

    translations[translation.language] = {
      meaning: translation.meaning ?? '',
      pronunciationGuide: translation.pronunciationGuide ?? '',
      nativePronunciation: translation.nativePronunciation ?? '',
    }
  })

  return {
    categoryId: content
      ? String(content.categoryId)
      : String(categories[0]?.categoryId ?? ''),
    contentType: content?.contentType ?? 'WORD',
    difficulty: content ? (content.difficulty ?? '') : 'BEGINNER',
    text: content?.text ?? '',
    exampleSentence: content?.exampleSentence ?? '',
    standardPronunciationText: content?.standardPronunciationText ?? '',
    translations,
  }
}

function ContentFormModal({
  categories,
  initialContent = null,
  mode = 'create',
  onClose,
  onSubmit,
}) {
  const isEditMode = mode === 'edit'
  const [formValues, setFormValues] = useState(() =>
    createInitialFormValues(initialContent, categories),
  )
  const [activeLanguage, setActiveLanguage] = useState('EN')
  const [audioFile, setAudioFile] = useState(null)
  const [videoFile, setVideoFile] = useState(null)
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const selectedCategory = categories.find(
    (category) => category.categoryId === Number(formValues.categoryId),
  )
  const isCultureCategory = selectedCategory?.categoryType === 'CULTURE'

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isSubmitting, onClose])

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }))
  }

  const handleCategoryChange = (event) => {
    const categoryId = event.target.value
    const category = categories.find(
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

  const handleTranslationChange = (event) => {
    const { name, value } = event.target

    setFormValues((previousValues) => ({
      ...previousValues,
      translations: {
        ...previousValues.translations,
        [activeLanguage]: {
          ...previousValues.translations[activeLanguage],
          [name]: value,
        },
      },
    }))
  }

  const getFileExtension = (file) =>
    file?.name.split('.').pop()?.toLowerCase() ?? ''

  const validateForm = () => {
    if (
      !formValues.categoryId ||
      !formValues.contentType ||
      !formValues.text.trim()
    ) {
      return '카테고리, 콘텐츠 유형, 학습 텍스트를 입력해 주세요.'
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

    const incompleteTranslation = TRANSLATION_LANGUAGES.find(({ code }) => {
      const translation = formValues.translations[code]
      return (
        !translation.meaning.trim() ||
        !translation.pronunciationGuide.trim() ||
        (code !== 'KR' && !translation.nativePronunciation.trim())
      )
    })

    if (incompleteTranslation) {
      return `${incompleteTranslation.label} 번역의 필수 항목을 모두 입력해 주세요.`
    }

    if (
      !formValues.standardPronunciationText.trim() &&
      !formValues.translations.KR.nativePronunciation.trim()
    ) {
      return '표준 발음 표기와 한국어 모국어 발음 표기 중 하나를 입력해 주세요.'
    }

    return ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationError = validateForm()

    if (validationError) {
      setFormError(validationError)
      return
    }

    const translations = TRANSLATION_LANGUAGES.map(({ code }) => ({
      language: code,
      meaning: formValues.translations[code].meaning.trim(),
      pronunciationGuide:
        formValues.translations[code].pronunciationGuide.trim(),
      nativePronunciation:
        formValues.translations[code].nativePronunciation.trim(),
    })).filter(
      ({ meaning, pronunciationGuide, nativePronunciation }) =>
        meaning || pronunciationGuide || nativePronunciation,
    )

    const payload = {
      content: {
        categoryId: Number(formValues.categoryId),
        contentType: formValues.contentType,
        difficulty: isCultureCategory ? null : formValues.difficulty,
        text: formValues.text.trim(),
        exampleSentence: formValues.exampleSentence.trim(),
        standardPronunciationText:
          formValues.standardPronunciationText.trim(),
        translations,
      },
      audioFile,
      videoFile,
    }

    setIsSubmitting(true)
    setFormError('')

    try {
      await onSubmit(payload)
    } catch (error) {
      setFormError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      className="admin-home__modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose()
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
            disabled={isSubmitting}
            onClick={onClose}
            type="button"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>

        <form
          aria-busy={isSubmitting}
          className="admin-home__modal-form"
          onSubmit={handleSubmit}
        >
          <fieldset
            className="admin-home__form-grid admin-home__modal-fieldset"
            disabled={isSubmitting}
          >
            <label className="admin-home__form-field">
              <span>카테고리 *</span>
              <select
                name="categoryId"
                onChange={handleCategoryChange}
                required
                value={formValues.categoryId}
              >
                <optgroup label="공부용 학습">
                  {categories.filter(
                    (category) => category.categoryType === 'BASIC',
                  ).map((category) => (
                    <option key={category.categoryId} value={category.categoryId}>
                      {category.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="문화 학습">
                  {categories.filter(
                    (category) => category.categoryType === 'CULTURE',
                  ).map((category) => (
                    <option key={category.categoryId} value={category.categoryId}>
                      {category.name}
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
              <span>난이도 {isCultureCategory ? '(해당 없음)' : '(선택)'}</span>
              <select
                disabled={isCultureCategory}
                name="difficulty"
                onChange={handleFormChange}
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
              <span>
                표준 발음 표기 * (한국어 발음 표기와 둘 중 하나 필수)
              </span>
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

            <section className="admin-home__translation-section">
              <div className="admin-home__translation-heading">
                <h3>언어별 번역 *</h3>
                <small>
                  한국어·영어·일본어·중국어를 모두 입력해야 합니다.
                </small>
              </div>

              <div
                aria-label="번역 언어 선택"
                className="admin-home__translation-tabs"
                role="tablist"
              >
                {TRANSLATION_LANGUAGES.map(({ code, label }) => (
                  <button
                    aria-controls="translation-fields"
                    aria-selected={activeLanguage === code}
                    className={`admin-home__translation-tab${
                      activeLanguage === code ? ' is-active' : ''
                    }`}
                    key={code}
                    onClick={() => setActiveLanguage(code)}
                    role="tab"
                    type="button"
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div
                aria-label={`${activeLanguage} 번역 입력`}
                className="admin-home__translation-fields"
                id="translation-fields"
                role="tabpanel"
              >
                <label className="admin-home__form-field">
                  <span>뜻 *</span>
                  <input
                    name="meaning"
                    onChange={handleTranslationChange}
                    placeholder="선택한 언어로 뜻을 입력하세요."
                    required
                    value={formValues.translations[activeLanguage].meaning}
                  />
                </label>

                <label className="admin-home__form-field">
                  <span>
                    모국어 발음 표기{' '}
                    {activeLanguage === 'KR'
                      ? '* (표준 발음 표기와 둘 중 하나 필수)'
                      : '*'}
                  </span>
                  <input
                    name="nativePronunciation"
                    onChange={handleTranslationChange}
                    placeholder="예: sa-gwa"
                    required={activeLanguage !== 'KR'}
                    value={
                      formValues.translations[activeLanguage]
                        .nativePronunciation
                    }
                  />
                </label>

                <label className="admin-home__form-field admin-home__form-field--wide">
                  <span>발음 도움말 *</span>
                  <textarea
                    name="pronunciationGuide"
                    onChange={handleTranslationChange}
                    placeholder="선택한 언어로 발음 방법을 입력하세요."
                    required
                    rows="2"
                    value={
                      formValues.translations[activeLanguage]
                        .pronunciationGuide
                    }
                  />
                </label>
              </div>
            </section>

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
          </fieldset>

          {formError && (
            <p className="admin-home__form-error" role="alert">
              {formError}
            </p>
          )}

          <div className="admin-home__modal-actions">
            <button
              className="admin-home__modal-cancel"
              disabled={isSubmitting}
              onClick={onClose}
              type="button"
            >
              취소
            </button>
            <button
              className="admin-home__modal-submit"
              disabled={isSubmitting}
              type="submit"
            >
              <FiPlus aria-hidden="true" />
              {isSubmitting
                ? `${isEditMode ? '수정' : '등록'} 중...`
                : `콘텐츠 ${isEditMode ? '수정' : '등록'}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContentFormModal
