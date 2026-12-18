import { useTranslation } from 'react-i18next'
import { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, Search, ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { useFavorites } from '../hooks/useFavorites'
import LanguageSwitcher from '../components/LanguageSwitcher'
import ThemeToggle from '../components/ThemeToggle'
const links = ['home', 'shop', 'about', 'payment', 'contact']
export default function Navbar() {
  const { t } = useTranslation()
  const [menu, set] = useState(false)
  const header = useRef(null)
  useEffect(() => {
    if (!menu) return
    function dismiss(event) {
      if (
        event.key === 'Escape' ||
        (event.type === 'pointerdown' &&
          !header.current?.contains(event.target))
      )
        set(false)
    }
    const close = () => set(false)
    window.addEventListener('popstate', close)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', dismiss)
    return () => {
      window.removeEventListener('popstate', close)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', dismiss)
    }
  }, [menu])
  const { count, show } = useCart()
  const { favorites } = useFavorites()

  return (
    <header ref={header}>
      <div className="wrap bar">
        <Link className="logo" to="/" onClick={() => set(false)}>
          <img width="40" src="/berry.svg" alt="" />
          STRAWBERRY <span>UZ</span>
        </Link>
        <nav id="siteMenu" className={menu ? 'expanded' : ''}>
          {links.map((k) => (
            <NavLink
              onClick={() => set(false)}
              key={k}
              to={k === 'home' ? '/' : '/' + k}
            >
              {t(k)}
            </NavLink>
          ))}
        </nav>
        <div
          className="tools"
          onClick={(e) => {
            if (e.target.closest('a')) set(false)
          }}
        >
          <Link to="/shop?search=1" aria-label={t('search')}>
            <Search />
          </Link>
          <Link className="relative" to="/shop?fav=1" aria-label={t('fav')}>
            <Heart />
            {favorites.length > 0 && <i />}
          </Link>
          <button
            className="relative headerCart"
            aria-label={t('cart')}
            onClick={() => {
              set(false)
              show(true)
            }}
          >
            <ShoppingBag />
            <motion.b
              key={count}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
            >
              {count}
            </motion.b>
          </button>
          <ThemeToggle />
          <LanguageSwitcher />
          <button
            className="hamb"
            aria-controls="siteMenu"
            aria-expanded={menu}
            aria-label={t('menu')}
            onClick={() => set(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
