import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer>
      <div className="wrap flex flex-wrap gap-6 items-center">
        <Link className="logo mr-auto" to="/">
          <img src="/berry.svg" width="32" alt="" />
          STRAWBERRY <span>UZ</span>
        </Link>
        {['shop', 'about', 'payment', 'contact'].map((k) => (
          <Link key={k} to={'/' + k}>
            {t(k)}
          </Link>
        ))}
      </div>
    </footer>
  )
}
