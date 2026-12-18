import { useTranslation } from 'react-i18next'
import { Search } from 'lucide-react'
export default function SearchBar({ value, onChange, focus }) {
  const { t } = useTranslation()
  return (
    <label className="search">
      <Search size={18} />
      <input
        type="search"
        placeholder={t('search')}
        autoFocus={focus}
        aria-label={t('search')}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}
