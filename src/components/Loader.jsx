import { useTranslation } from 'react-i18next'
export default function Loader({ status, retry, children, fallback }) {
  const { t } = useTranslation()
  if (status === 'loading')
    return (
      <div className="p-8 text-center">
        <span aria-label={t('loading')} className="loading loading-spinner" />
      </div>
    )
  if (status === 'error')
    return (
      <>
        <div role="alert" className="p-6">
          {t('error')}{' '}
          <button className="link" onClick={retry}>
            {t('retry')}
          </button>{' '}
          {fallback && t('offline')}
        </div>
        {fallback && children}
      </>
    )
  return children
}
