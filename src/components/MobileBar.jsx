import { NavLink } from 'react-router-dom'
import { House, Store, ShoppingBag, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCart } from '../hooks/useCart'
import Assistant from './Assistant'

export default function MobileBar() {
  const { t } = useTranslation()
  const { count, show } = useCart()
  return (
    <div className="mobileBar">
      <NavLink to="/">
        <House />
        {t('home')}
      </NavLink>
      <NavLink to="/shop">
        <Store />
        {t('shop')}
      </NavLink>
      <button className="mobileCart" onClick={() => show(true)}>
        <span className="relative">
          <ShoppingBag />
          {count > 0 && <b>{count}</b>}
        </span>
        {t('cart')}
      </button>
      <NavLink to="/contact">
        <Phone />
        {t('contact')}
      </NavLink>
      <Assistant />
    </div>
  )
}
