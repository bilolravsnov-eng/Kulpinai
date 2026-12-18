import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
export default function NotFound() {
  const { t } = useTranslation()
  return (
    <div className="wrap page">
      <h1>404</h1>
      {t('missing')}{' '}
      <Link className="link" to="/">
        {t('home')}
      </Link>
    </div>
  )
}
