import { ThemeContext } from '../hooks/useTheme'
import { useEffect } from 'react'
import { useSaved } from '../hooks/data'
function useValue() {
  const [dark, toggle] = useSaved('dark', false)
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  return { dark, toggle: () => toggle(!dark) }
}
export function ThemeProvider({ children }) {
  return (
    <ThemeContext.Provider value={useValue()}>{children}</ThemeContext.Provider>
  )
}
