import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
export default function LanguageSwitcher() {
  const { t } = useTranslation()
  const { language, change } = useLanguage()
  return (
    <label className="flex items-center relative">
      <select
        aria-label={t('lang')}
        value={language}
        onChange={(e) => change(e.target.value)}
      >
        {['uz', 'ru', 'en'].map((k) => (
          <option key={k} value={k}>
            {k.toUpperCase()}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-0 pointer-events-none" size={14} />
    </label>
  )
}
