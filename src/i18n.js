import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import uz from './locales/uz.json'
import ru from './locales/ru.json'
import en from './locales/en.json'
const saved = localStorage.getItem('language')
i18n
  .use(initReactI18next)
  .init({
    resources: {
      uz: { translation: uz },
      ru: { translation: ru },
      en: { translation: en },
    },
    lng: ['uz', 'ru', 'en'].includes(saved) ? saved : 'uz',
    fallbackLng: 'uz',
    interpolation: { escapeValue: false },
    showSupportNotice: false,
  })
export default i18n
