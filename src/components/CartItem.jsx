import { useTranslation } from 'react-i18next'
import { Trash2 } from 'lucide-react'
import { money } from '../api'
import { useCart } from '../hooks/useCart'
import { useLanguage } from '../hooks/useLanguage'
import QuantitySelector from '../components/QuantitySelector'
import Photo from '../components/Photo'
export default function CartItem({ item, edit = false }) {
  const { t } = useTranslation()
  const { product: p, size, qty, key, cost } = item
  const { language } = useLanguage()
  const { update } = useCart()
  return (
    <div className="line cartRow">
      <Photo product={p} />
      <div className="flex-1">
        {p.name[language]}
        <small>
          {qty} × {size} {t(p.unit)}
        </small>
        {edit && <QuantitySelector qty={qty} set={(n) => update(key, n)} />}
      </div>
      <div>
        {money(cost)}
        {edit && (
          <button
            className="block ml-auto mt-2"
            aria-label={t('remove')}
            onClick={() => update(key, 0)}
          >
            <Trash2 size={17} />
          </button>
        )}
      </div>
    </div>
  )
}
