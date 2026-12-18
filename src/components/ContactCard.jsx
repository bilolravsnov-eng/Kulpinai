import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Phone, Copy } from 'lucide-react'
import toast from 'react-hot-toast'
export default function ContactCard({ number }) {
  const { t } = useTranslation()
  async function copy() {
    try {
      await navigator.clipboard.writeText(number)
      toast.success(t('copied'))
    } catch {
      toast.error(t('error'))
    }
  }
  return (
    <motion.div className="line" whileHover={{ y: -3 }}>
      <Phone className="ringPhone" />
      {number ? (
        <>
          <a href={'tel:' + number.replaceAll(' ', '')}>{number}</a>
          <button aria-label={t('copy')} onClick={copy}>
            <Copy />
          </button>
        </>
      ) : (
        t('soon')
      )}
    </motion.div>
  )
}
