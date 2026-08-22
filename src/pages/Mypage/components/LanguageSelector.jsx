import { useState } from 'react'

function LanguageSelector({ copy, nativeLanguage, onNativeLanguageChange }) {
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleLanguageSubmit = async (nextNativeLanguage) => {
    setErrorMessage('')
    setIsSubmitting(true)

    try {
      await onNativeLanguageChange(nextNativeLanguage)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : '')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div aria-label={copy.selectionAria} className="mypage__language-grid">
        {copy.options.map(({ label, value }) => (
          <button
            aria-pressed={nativeLanguage === value}
            className={nativeLanguage === value ? 'is-selected' : ''}
            disabled={isSubmitting}
            key={value}
            onClick={() => handleLanguageSubmit(value)}
            type="button"
          >
            {label}
          </button>
        ))}
      </div>
      {errorMessage && <p className="mypage__field-error" role="alert">{errorMessage}</p>}
    </>
  )
}

export default LanguageSelector
