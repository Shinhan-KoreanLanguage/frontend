import { useOutletContext } from 'react-router'
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from '@/localization/authTranslations.js'
import { homeTranslations } from '@/localization/homeTranslations.js'

function getStoredLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY) ?? DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

function useHomeCopy() {
  const outletContext = useOutletContext()
  const language = outletContext?.language ?? getStoredLanguage()

  return homeTranslations[language] ?? homeTranslations[DEFAULT_LANGUAGE]
}

export default useHomeCopy
