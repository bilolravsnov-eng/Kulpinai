import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { CreditCard, Banknote, Smartphone } from 'lucide-react'
export default function PaymentCard({ method, active, select }) {
  const { t } = useTranslation()
  const Icon =
    method === 'cash'
      ? Banknote
      : ['Click', 'Payme'].includes(method)
      ? Smartphone
      : CreditCard
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      type="button"
      aria-pressed={active}
      onClick={select}
    >
      <Icon size={19} />
      {method === 'cash' ? t(method) : method}
    </motion.button>
  )
}
