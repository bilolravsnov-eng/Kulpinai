import { Truck, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useCart } from '../hooks/useCart'
import { money } from '../api'
import { deliveryFees } from '../delivery'
import Panel from './Panel'

export default function DeliveryPanel({ close }) {
  const { t } = useTranslation()
  const { area, setArea, total, fee, count } = useCart()
  return (
    <Panel close={close}>
      <div className="p-7 pt-14">
        <Truck size={38} color="var(--green)" />
        <h3>{t('delivery')}</h3>
        <small>{t('demo')}</small>
        <label className="block mt-6">
          {t('area')}
          <select
            className="block w-full mt-2"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          >
            {Object.keys(deliveryFees).map((k) => (
              <option key={k} value={k}>
                {t(k)}
              </option>
            ))}
          </select>
        </label>
        <div className="demo" aria-live="polite">
          <div className="flex justify-between gap-2">
            {t('delivery')}
            <strong>{money(fee)}</strong>
          </div>
          {count > 0 && (
            <>
              <div className="flex justify-between mt-2">
                {t('cart')}
                <span>{money(total)}</span>
              </div>
              <div className="flex justify-between mt-3 pt-3 border-t border-current/15">
                {t('total')}
                <strong>{money(total + fee)}</strong>
              </div>
            </>
          )}
        </div>
        <Link className="pill" to={count ? '/payment' : '/shop'}>
          {t(count ? 'payment' : 'now')}
          <ArrowRight size={18} />
        </Link>
      </div>
    </Panel>
  )
}
