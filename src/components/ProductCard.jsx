import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Heart } from 'lucide-react'
import { money } from '../api'
import { useCart } from '../hooks/useCart'
import { useLanguage } from '../hooks/useLanguage'
import { useFavorites } from '../hooks/useFavorites'
import WeightSelector from '../components/WeightSelector'
import QuantitySelector from '../components/QuantitySelector'
import Photo from '../components/Photo'
import toast from 'react-hot-toast'
export default function ProductCard({ product: p, details, close }) {
  const { t } = useTranslation()
  const { language } = useLanguage()
  const { favorites, toggle } = useFavorites()
  const { add, show } = useCart()
  const navigate = useNavigate()
  const [size, setSize] = useState(1)
  const [qty, setQty] = useState(1)
  function order(buy) {
    add(p.id, size, qty)
    close?.()
    toast.success(t('added'))
    if (buy) navigate('/payment')
    else show(true)
  }
  return (
    <motion.article
      className="product"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="productPic">
        <button disabled={!details} onClick={details}>
          <Photo product={p} loading="lazy" />
        </button>
        <button
          className="heart"
          aria-label={t('fav')}
          aria-pressed={favorites.includes(p.id)}
          onClick={() => toggle(p.id)}
        >
          <Heart />
        </button>
      </div>
      <div className="productInfo">
        <small>
          {t(p.stock ? 'available' : 'sold')} {p.rating && <>★ {p.rating}</>}{' '}
          {p.oldPrice > p.price && <s>{money(p.oldPrice)}</s>}
        </small>
        <h3>
          <button disabled={!details} onClick={details}>
            {p.name[language]}
          </button>
        </h3>
        <p>{p.description[language]}</p>
        <strong>{money(p.price * size * qty)}</strong>{' '}
        <small>
          · {money(p.price)}/{t(p.unit)}
        </small>
        <div className="flex justify-between my-4 items-center">
          {p.unit === 'kg' ? (
            <WeightSelector size={size} set={setSize} />
          ) : (
            t('box')
          )}
          <QuantitySelector qty={qty} set={setQty} />
        </div>
        <div className="actions">
          <button disabled={!p.stock} onClick={() => order(false)}>
            <ShoppingBag size={16} />
            {t('add')}
          </button>
          <button disabled={!p.stock} onClick={() => order(true)}>
            {t('buy')}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
