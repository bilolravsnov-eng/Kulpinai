import MobileBar from '../components/MobileBar'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Phone } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CartDrawer from '../components/CartDrawer'
import ScrollToTop from '../components/ScrollToTop'
export default function MainLayout({ children }) {
  const { t } = useTranslation()
  const location = useLocation()
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <motion.main
        key={location.key}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {children}
      </motion.main>
      <Footer />
      <CartDrawer />
      <MobileBar />
      {location.pathname !== '/contact' && (
        <Link className="call" aria-label={t('contact')} to="/contact">
          <Phone size={21} />
        </Link>
      )}
    </>
  )
}
