import { useEffect, useState } from 'react'
import { Outlet } from 'react-router'
import {
  authTranslations,
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from '@/localization/authTranslations.js'
import { mypageTranslations } from '@/localization/mypageTranslations.js'

function getInitialLanguage() {
  try {
    const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY)

    if (storedLanguage && authTranslations[storedLanguage]) {
      return storedLanguage
    }
  } catch {
    return DEFAULT_LANGUAGE
  }

  return DEFAULT_LANGUAGE
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage)
  const copy = {
    ...authTranslations[language],
    mypage: mypageTranslations[language],
  }

  useEffect(() => {
    document.documentElement.lang = language === 'KR' ? 'ko' : 'en'

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      // 저장할 수 없는 환경에서도 현재 화면의 언어 변경은 유지합니다.
    }
  }, [language])

  return <Outlet context={{ copy, language, setLanguage }} />
}

export default App
