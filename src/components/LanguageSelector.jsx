import { useEffect, useRef, useState } from 'react'
import { useOutletContext } from 'react-router'
import { LuCheck, LuChevronDown, LuGlobe } from 'react-icons/lu'

function LanguageSelector({ form, name }) {
  const { copy, language, setLanguage } = useOutletContext()
  const [isOpen, setIsOpen] = useState(false)
  const selectorRef = useRef(null)
  const languageOptions = [
    { code: 'KR', label: copy.common.korean, symbol: '가' },
    { code: 'EN', label: copy.common.english, symbol: 'A' },
    { code: 'JP', label: copy.common.japanese, symbol: 'あ' },
    { code: 'CN', label: copy.common.chinese, symbol: '中' },
  ]
  const selectedLanguage = languageOptions.find(({ code }) => code === language)
    ?? languageOptions[0]

  useEffect(() => {
    function handlePointerDown(event) {
      if (!selectorRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  function selectLanguage(nextLanguage) {
    setLanguage(nextLanguage)
    setIsOpen(false)
  }

  return (
    <div
      className="absolute top-5 right-5 z-20 sm:top-6 sm:right-6"
      ref={selectorRef}
    >
      {name && (
        <input form={form} name={name} type="hidden" value={language} />
      )}

      <button
        aria-controls="auth-language-menu"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`${copy.common.language}: ${selectedLanguage.label}`}
        className="flex h-11 min-w-[136px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-2.5 pr-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        id="auth-language-trigger"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span
          aria-hidden="true"
          className="flex size-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600"
        >
          <LuGlobe className="size-4" />
        </span>
        <span className="flex-1 text-left">{selectedLanguage.label}</span>
        <LuChevronDown
          aria-hidden="true"
          className={`size-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          aria-labelledby="auth-language-trigger"
          className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_16px_40px_rgba(15,23,42,0.14)]"
          id="auth-language-menu"
          role="listbox"
        >
          <p className="px-3 pt-2 pb-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
            {copy.common.language}
          </p>
          {languageOptions.map((option) => {
            const isSelected = option.code === language

            return (
              <button
                aria-selected={isSelected}
                className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 ${
                  isSelected
                    ? 'bg-blue-50 font-semibold text-blue-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
                key={option.code}
                onClick={() => selectLanguage(option.code)}
                role="option"
                type="button"
              >
                <span
                  aria-hidden="true"
                  className={`flex size-8 items-center justify-center rounded-lg text-xs font-bold ${
                    isSelected
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {option.symbol}
                </span>
                <span className="flex-1 text-left">{option.label}</span>
                <LuCheck
                  aria-hidden="true"
                  className={`size-4 text-blue-600 ${isSelected ? 'opacity-100' : 'opacity-0'}`}
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default LanguageSelector
