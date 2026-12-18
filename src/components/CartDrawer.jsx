import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { money } from '../api'
import { useCart } from '../hooks/useCart'
import CartItem from '../components/CartItem'
import Panel from '../components/Panel'
export default function CartDrawer() {
  const { t } = useTranslation()
  const { items, total, clear, open, show } = useCart()
  const close = () => show(false)
  return (
    open && (
      <Panel drawer close={close}>
        <h2>{t('cart')}</h2>
        {items.length ? (
          <>
            {items.map((item) => (
              <CartItem edit key={item.key} item={item} />
            ))}
            <button className="link" onClick={clear}>
              {t('clear')}
            </button>
            <h3>
              {t('total')} · {money(total)}
            </h3>
            <Link className="pill" onClick={close} to="/payment">
              {t('payment')} <ArrowRight />
            </Link>
          </>
        ) : (
          <>
            <p>{t('empty')}</p>
            <Link className="pill" to="/shop" onClick={close}>
              {t('now')}
            </Link>
          </>
        )}
      </Panel>
    )
  )
}
