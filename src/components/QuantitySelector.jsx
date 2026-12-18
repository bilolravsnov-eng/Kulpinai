import { useTranslation } from 'react-i18next'
import { Plus, Minus } from 'lucide-react'
export default function QuantitySelector({ qty, set }) {
  const { t } = useTranslation()
  return (
    <div className="qty" role="group" aria-label={t('qty')}>
      <button disabled={qty <= 1} aria-label="−" onClick={() => set(qty - 1)}>
        <Minus />
      </button>
      {qty}
      <button aria-label="+" onClick={() => set(qty + 1)}>
        <Plus />
      </button>
    </div>
  )
}
