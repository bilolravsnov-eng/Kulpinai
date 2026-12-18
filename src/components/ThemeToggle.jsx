import { useTranslation } from 'react-i18next'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
export default function ThemeToggle() {
  const { t } = useTranslation()
  const { dark, toggle } = useTheme()
  return (
    <button aria-label={t('theme')} onClick={toggle}>
      {dark ? <Sun /> : <Moon />}
    </button>
  )
}
