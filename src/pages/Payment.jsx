import { deliveryFees } from '../delivery'
import PaymentDetails from '../components/PaymentDetails'
import { useTranslation } from 'react-i18next'
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, LoaderCircle } from 'lucide-react'
import { money } from '../api'
import { useCart } from '../hooks/useCart'
import { useProducts } from '../hooks/useProducts'
import { useOrders } from '../hooks/useOrders'
import CartItem from '../components/CartItem'
import PaymentCard from '../components/PaymentCard'
import PaymentStats from '../components/PaymentStats'
import Loader from '../components/Loader'
import Fields from '../components/Fields'
import toast from 'react-hot-toast'
import { valid } from '../validate'
export default function Payment() {
  const { t } = useTranslation()
  const { items, total, weight, clear, area, setArea, fee } = useCart()
  const { status, retry } = useProducts()
  const { submit } = useOrders()
  const [showDetails, setShowDetails] = useState(false)
  const [method, select] = useState('cash')

  const [state, set] = useState('')
  const [receipt, save] = useState(null)

  const { hash } = useLocation()
  const target = useRef(null)
  useEffect(() => {
    if (hash === '#methods' && status !== 'loading')
      target.current?.scrollIntoView?.({ block: 'start' })
  }, [hash, status])
  const methods = (
    <>
      <div className="methods" id="methods" ref={target}>
        {['UZCARD', 'HUMO', 'VISA', 'Click', 'Payme', 'cash'].map((m) => (
          <PaymentCard
            key={m}
            method={m}
            active={m === method}
            select={() => {
              select(m)
              setShowDetails(true)
            }}
          />
        ))}
      </div>
      {showDetails && <PaymentDetails method={method} />}
    </>
  )
  async function confirm(e) {
    e.preventDefault()
    const customer = Object.fromEntries(new FormData(e.currentTarget))
    if (!valid(customer)) return toast.error(t('invalid'))
    set('pending')
    try {
      const result = await submit({
        customer,
        area,
        method,
        fee,
        total: total + fee,
        weight,
        items: items.map(({ id, size, qty, cost }) => ({
          id,
          size,
          qty,
          cost,
        })),
      })
      save(result)
      clear()
      set('success')
    } catch {
      set('failed')
      toast.error(t('failed'))
    }
  }
  return (
    <section className="wrap page">
      <h1>{t('payment')}</h1>
      <div className="demo">{t('demo')}</div>
      <Loader fallback status={status} retry={retry}>
        {items.length ? (
          <div className="columns">
            <form noValidate onSubmit={confirm}>
              <fieldset disabled={state === 'pending'}>
                <Fields />
                <label>
                  {t('area')}
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  >
                    {Object.keys(deliveryFees).map((k) => (
                      <option value={k} key={k}>
                        {t(k)}
                      </option>
                    ))}
                  </select>
                </label>
                {methods}
                {state === 'failed' && <p role="alert">{t('failed')}</p>}
                <button
                  className="pill"
                  disabled={items.some((i) => !i.product.stock)}
                >
                  {state === 'pending' ? (
                    <>
                      <LoaderCircle className="animate-spin" />
                      {t(state)}
                    </>
                  ) : (
                    t('confirm')
                  )}
                </button>
              </fieldset>
            </form>
            <div className="sheet">
              <h2>{t('cart')}</h2>
              {items.map((item) => (
                <CartItem key={item.key} item={item} />
              ))}
              <p>
                {t('weight')} · {weight} {t('kg')}
              </p>
              <p>
                {t('delivery')} · {money(fee)}
              </p>
              <h3>
                {t('total')} · {money(total + fee)}
              </h3>
            </div>
          </div>
        ) : receipt ? (
          <div className="sheet">
            <motion.div initial={{ scale: 0.4 }} animate={{ scale: 1 }}>
              <CheckCircle2 size={44} color="#15803d" />
            </motion.div>
            <h3>
              {t('success')} #{receipt.id}
            </h3>
            {t(receipt.status)} · {money(receipt.total)}
          </div>
        ) : (
          <>
            {methods}
            <Link className="pill" to="/shop">
              {t('now')}
            </Link>
          </>
        )}
      </Loader>
      <PaymentStats />
    </section>
  )
}
