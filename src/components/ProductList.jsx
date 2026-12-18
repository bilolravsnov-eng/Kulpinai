import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import Loader from '../components/Loader'
export default function ProductList({ list }) {
  const { t } = useTranslation()
  const { status, retry } = useProducts()
  const [selected, set] = useState(null)
  return (
    <Loader fallback status={status} retry={retry}>
      {!list.length ? (
        <p>{t('empty')}</p>
      ) : (
        <div className="products">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} details={() => set(p)} />
          ))}
        </div>
      )}
      {selected && <ProductModal product={selected} close={() => set(null)} />}
    </Loader>
  )
}
