import { LanguageContext } from '../hooks/useLanguage'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'

function useValue() {
  const { i18n } = useTranslation()
  const language = i18n.language
  useEffect(() => {
    document.documentElement.lang = language
    localStorage.setItem('language', language)
  }, [language])
  return { language, change: (lang) => i18n.changeLanguage(lang) }
}
export function LanguageProvider({ children }) {
  return (
    <LanguageContext.Provider value={useValue()}>
      {children}
    </LanguageContext.Provider>
  )
}
