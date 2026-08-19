function LanguageSelector({ copy, nativeLanguage, onNativeLanguageChange }) {
  const handleLanguageSubmit = (nextNativeLanguage) => {
    // TODO: 공통 인증 함수 반영 후 모국어 수정 API 연동
    onNativeLanguageChange(nextNativeLanguage)
  }

  return (
    <div aria-label={copy.selectionAria} className="mypage__language-grid">
      {copy.options.map(({ label, value }) => (
        <button
          aria-pressed={nativeLanguage === value}
          className={nativeLanguage === value ? 'is-selected' : ''}
          key={value}
          onClick={() => handleLanguageSubmit(value)}
          type="button"
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default LanguageSelector
