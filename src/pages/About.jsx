import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Flower2 } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import FAQ from '../components/FAQ'
import Photo from '../components/Photo'
export default function About() {
  const { t } = useTranslation()
  const { products } = useProducts()
  return (
    <article className="wrap page">
      <div className="eyebrow">
        <Leaf />
        {t('about')}
      </div>
      <h1>{t('story')}</h1>
      <p>
        {t('history')} {t('varieties')}
      </p>
      <div className="gallery">
        {[4, 1, 0].map(
          (i) => products[i] && <Photo key={i} product={products[i]} />
        )}
      </div>
      <div className="growth">
        <Flower2 />
        <img src="/berry.svg" alt={t('fresh')} />
      </div>
      {['grow', 'pick', 'wrap', 'ship'].map((k, i) => (
        <motion.div
          key={k}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="step"
        >
          <b>0{i + 1}</b>
          {t(k)}
        </motion.div>
      ))}
      <p>{t('facts')}</p>
      <Link to="/shop" className="pill">
        {t('now')} <ArrowRight />
      </Link>
      <FAQ />
    </article>
  )
}
