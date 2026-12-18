import { useTranslation } from 'react-i18next'
import { useState, useEffect } from 'react'
import { useReducedMotion, animate } from 'framer-motion'
import { money } from '../api'
import { useOrders } from '../hooks/useOrders'
import Loader from '../components/Loader'
function Counter({ value }) {
  const [n, set] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    const animation = animate(0, value, {
      duration: reduce ? 0 : 0.6,
      onUpdate: (v) => set(Math.round(v)),
    })
    return () => animation.stop()
  }, [value, reduce])
  return <b>{n}</b>
}
export default function PaymentStats() {
  const { t } = useTranslation()
  const { orders, status, retry } = useOrders()
  return (
    <Loader status={status} retry={retry}>
      <div className="metrics">
        {['paid', 'confirmed', 'pending', 'delivered'].map((k) => (
          <div key={k}>
            <Counter
              value={
                orders.filter((o) =>
                  k === 'paid'
                    ? o.paymentStatus === 'paid' && !o.demo
                    : o.status === k
                ).length
              }
            />
            {t(k)}
          </div>
        ))}
      </div>
      <h2>{t('historyOrders')}</h2>
      {orders.length ? (
        [...orders].reverse().map((o) => (
          <div className="line" key={o.id}>
            #{o.id} · {t(o.status)} · {money(o.total)}
          </div>
        ))
      ) : (
        <p>{t('empty')}</p>
      )}
    </Loader>
  )
}
