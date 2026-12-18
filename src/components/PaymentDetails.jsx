import { Copy, CreditCard } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'

const number = '4455990077776666'

export default function PaymentDetails({ method }) {
  const { t } = useTranslation()

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(number)
      toast.success(t('copied'))
    } catch {
      toast.error(t('copyManually'))
    }
  }

  return (
    <div className="paymentDetails" aria-live="polite">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <CreditCard size={18} />
          {method === 'cash' ? t('cash') : method}
        </span>
        <button type="button" onClick={copyNumber} aria-label={t('copy')}>
          <Copy size={18} />
        </button>
      </div>
      <small>{t('demoCard')}</small>
      <strong dir="ltr">{number.match(/.{4}/g).join(' ')}</strong>
      <small>{t(method === 'cash' ? 'cashNote' : 'noTransfer')}</small>
    </div>
  )
}
