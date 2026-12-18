import { useTranslation } from 'react-i18next'
export default function Fields({ contact = false }) {
  const { t } = useTranslation()
  return (
    <>
      <small>{t('privacy')}</small>
      {['name', 'phone', contact ? 'message' : 'address'].map((field) => (
        <label key={field}>
          {t(field)}
          {field === 'message' ? (
            <textarea name={field} required maxLength={1000} />
          ) : (
            <input
              name={field}
              type={field === 'phone' ? 'tel' : 'text'}
              required
              maxLength={180}
            />
          )}
        </label>
      ))}
    </>
  )
}
