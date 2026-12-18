import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, Sprout } from 'lucide-react'
import { money } from '../api'
import { useProducts } from '../hooks/useProducts'
import { useLanguage } from '../hooks/useLanguage'
export default function Hero() {
  const { t } = useTranslation()
  const { products } = useProducts()
  const { language } = useLanguage()
  const [index, set] = useState(0)
  const product = products.find((p) => String(p.id) === ['1', '9', '10'][index])
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, 55])
  const reduce = useReducedMotion()
  return (
    <section className="heroArea">
      <motion.div
        className={'visual slide' + index}
        style={{ y: reduce ? 0 : y }}
        key={index}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55 }}
      >
        <img
          src={product?.image || '/images/1.jpg'}
          onError={(e) => (e.target.src = '/berry.svg')}
          alt={product?.name[language] || t('fresh')}
        />
      </motion.div>
      <div className="wrap stage">
        <motion.div
          className="pitch"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="eyebrow">
            <Sprout size={18} />
            {t('season')}
          </div>
          <h1>
            {t('title')}
            <br />
            <em>{t('accent')}</em>
          </h1>
          <p>{t('lead')}</p>
          <div className="flex gap-3 flex-wrap">
            <Link className="pill" to="/shop">
              {t('now')}
              <ArrowRight size={19} />
            </Link>
            <Link className="pill outlineBtn" to="/about">
              {t('more')}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>
        <div className="controls">
          <button aria-label={t('prev')} onClick={() => set((index + 2) % 3)}>
            <ArrowLeft />
          </button>
          <button aria-label={t('next')} onClick={() => set((index + 1) % 3)}>
            <ArrowRight />
          </button>
          {[0, 1, 2].map((i) => (
            <span className={index === i ? 'current' : ''} key={i} />
          ))}
        </div>
        {product && (
          <Link to={'/shop?id=' + product.id} className="tag">
            <div>
              {product.name[language]}
              <strong>
                {money(product.price)} / {t(product.unit)}
              </strong>
            </div>
            <ArrowUpRight />
          </Link>
        )}
        <img src="/berry.svg" className="floatBerry" alt="" />
        <span className="floatLeaf" />
      </div>
    </section>
  )
}
