import SelectionPanel from '../components/SelectionPanel'
import DeliveryPanel from '../components/DeliveryPanel'
import { useState } from 'react'
import Panel from '../components/Panel'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Truck, PackageCheck, CreditCard } from 'lucide-react'
import { money } from '../api'
import { useResource } from '../hooks/data'
import { useProducts } from '../hooks/useProducts'
import { useLanguage } from '../hooks/useLanguage'
import Hero from '../components/Hero'
import ProductList from '../components/ProductList'
import Loader from '../components/Loader'
import FAQ from '../components/FAQ'
import Photo from '../components/Photo'
export default function Home() {
  const { t } = useTranslation()
  const [panel, setPanel] = useState(null)
  const reviews = useResource('reviews')
  const { language } = useLanguage()
  const { products } = useProducts()
  return (
    <>
      <Hero />
      <div className="wrap">
        <div className="benefits">
          {[
            [Leaf, 'select'],
            [Truck, 'delivery'],
            [PackageCheck, 'pack'],
            [CreditCard, 'pay'],
          ].map(([Icon, k]) => {
            const content = (
              <>
                <Icon />
                <span>
                  <b>{t(k)}</b>
                  <small>{t(k + 'sub')}</small>
                </span>
              </>
            )
            if (k !== 'pay')
              return (
                <button
                  key={k}
                  type="button"
                  data-benefit={k}
                  aria-haspopup="dialog"
                  className="text-left"
                  onClick={() => setPanel(k)}
                >
                  {content}
                </button>
              )
            return (
              <Link key={k} to="/payment#methods">
                {content}
              </Link>
            )
          })}
        </div>
        {panel === 'select' && <SelectionPanel close={() => setPanel(null)} />}
        {panel === 'delivery' && <DeliveryPanel close={() => setPanel(null)} />}
        {panel === 'pack' && (
          <Panel close={() => setPanel(null)}>
            <img
              className="w-full h-44 object-cover"
              src="/images/10.jpg"
              alt={t('gift')}
            />
            <div className="p-6">
              <h3>{t('pack')}</h3>
              <ul className="grid gap-4 my-5">
                {[
                  [PackageCheck, 'wrap'],
                  [Truck, 'ship'],
                  [Leaf, 'cold'],
                ].map(([Icon, key]) => (
                  <li className="flex gap-3 text-sm items-start" key={key}>
                    <Icon size={21} color="var(--green)" />
                    {t(key)}
                  </li>
                ))}
              </ul>
              <Link to="/shop" className="pill">
                {t('now')}
                <ArrowRight size={18} />
              </Link>
            </div>
          </Panel>
        )}
        <section className="blockSpace">
          <div className="sectionTitle">
            <h2>{t('popular')}</h2>
            <Link to="/shop">
              {t('view')} <ArrowRight size={18} />
            </Link>
          </div>
          <ProductList list={products.slice(0, 4)} />
        </section>
        {products[9] && (
          <Link className="offer" to="/shop?id=10">
            <Photo product={products[9]} />
            <div>
              <small>{t('offer')}</small>
              <h2>{products[9].name[language]}</h2>
              {money(products[9].price)} <ArrowRight className="inline" />
            </div>
          </Link>
        )}
        <section className="blockSpace">
          <h2>{t('reviews')}</h2>
          <Loader {...reviews}>
            {reviews.data.length ? (
              reviews.data.map((r) => (
                <blockquote key={r.id}>
                  {r.text[language]} — {r.author}
                </blockquote>
              ))
            ) : (
              <p>{t('empty')}</p>
            )}
          </Loader>
        </section>
        <FAQ />
      </div>
    </>
  )
}
