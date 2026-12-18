import './firebase'
import './index.css'
import './mobile.css'
import './i18n'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
createRoot(document.getElementById('root')).render(
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <LanguageProvider>
        <ThemeProvider>
          <App />
          <Toaster />
        </ThemeProvider>
      </LanguageProvider>
    </BrowserRouter>
  </MotionConfig>
)
