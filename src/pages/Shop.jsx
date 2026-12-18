import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { useFavorites } from '../hooks/useFavorites'
import ProductList from '../components/ProductList'
import ProductFilter from '../components/ProductFilter'
import ProductModal from '../components/ProductModal'
const initial = { query: '', category: 'all', sort: 'sort', max: null }
export default function Shop() {
  const { t } = useTranslation()
  const { products } = useProducts()
  const { favorites } = useFavorites()
  const [params, setParams] = useSearchParams()
  const [filters, set] = useState(initial)
  const { query, category, max, sort } = filters
  const fav = params.has('fav')
  const list = products.filter(
    (p) =>
      (!fav || favorites.includes(p.id)) &&
      (category === 'all' || p.category === category) &&
      p.price <= (max ?? Infinity) &&
      Object.values(p.name).some((n) =>
        n.toLowerCase().includes(query.trim().toLowerCase())
      )
  )
  if (sort !== 'sort')
    list.sort((a, b) =>
      sort === 'low' ? a.price - b.price : b.price - a.price
    )
  const selected = products.find((p) => p.id === params.get('id'))
  return (
    <section className="wrap page">
      <h1>{t(fav ? 'fav' : 'shop')}</h1>
      <ProductFilter
        filters={filters}
        focus={params.has('search')}
        update={(v) => set({ ...filters, ...v })}
        limit={Math.max(0, ...products.map((p) => p.price))}
        clear={() => {
          set(initial)
          setParams({})
        }}
      />
      <ProductList list={list} />
      {selected && (
        <ProductModal
          product={selected}
          close={() => setParams({}, { replace: true })}
        />
      )}
    </section>
  )
}
