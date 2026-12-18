import { useTranslation } from 'react-i18next'
export default function WeightSelector({ size, set }) {
  const { t } = useTranslation()
  return (
    <select
      aria-label={t('weight')}
      value={size}
      onChange={(e) => set(Number(e.target.value))}
    >
      {[0.5, 1, 2, 3, 5].map((n) => (
        <option value={n} key={n}>
          {n === 0.5 ? '500 ' + t('g') : n + ' ' + t('kg')}
        </option>
      ))}
    </select>
  )
}
