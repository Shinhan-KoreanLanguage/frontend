function LanguageSelector({ copy, nativeLanguage, onNativeLanguageChange }) {
  const handleLanguageSubmit = (nextNativeLanguage) => {
    console.log('모국어 변경', nextNativeLanguage)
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
