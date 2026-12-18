import { ArrowRight, Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { money } from '../api'
import { useProducts } from '../hooks/useProducts'
import { useLanguage } from '../hooks/useLanguage'
import Loader from './Loader'
import Panel from './Panel'
import Photo from './Photo'

export default function SelectionPanel({ close }) {
  const { t } = useTranslation()
  const { language } = useLanguage()
  const { products, status, retry } = useProducts()
  const fresh = products
    .filter((p) => p.stock && p.category === 'fresh')
    .sort((a, b) => a.price - b.price)

  return (
    <Panel close={close}>
      <div className="px-5 pt-16 pb-5">
        <div className="eyebrow">
          <Leaf size={16} />
          {t('fresh')}
        </div>
        <h3>{t('select')}</h3>
        <p className="text-sm">{t('selectionTip')}</p>
        <Loader status={status} retry={retry} fallback>
          {!fresh.length && <p>{t('empty')}</p>}
          {fresh.map((p) => (
            <Link
              key={p.id}
              to={'/shop?id=' + encodeURIComponent(p.id)}
              className="flex items-center gap-3 py-3 border-t border-current/10"
            >
              <Photo
                product={p}
                className="size-16 rounded-xl object-cover"
                loading="lazy"
              />
              <span className="flex-1">
                <b>{p.name[language]}</b>
                <small>{p.description[language]}</small>
                <strong className="text-sm text-[var(--green)]">
                  {money(p.price)} / {t(p.unit)}
                </strong>
              </span>
              <ArrowRight size={18} />
            </Link>
          ))}
        </Loader>
        <Link to="/shop" className="pill mt-4">
          {t('view')}
          <ArrowRight size={18} />
        </Link>
      </div>
    </Panel>
  )
}
