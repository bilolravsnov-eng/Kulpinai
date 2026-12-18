import { useTranslation } from 'react-i18next'
import { money } from '../api'
import SearchBar from '../components/SearchBar'
export default function ProductFilter({
  filters,
  update,
  limit,
  focus,
  clear,
}) {
  const { t } = useTranslation()
  return (
    <div className="filters">
      <SearchBar
        value={filters.query}
        focus={focus}
        onChange={(query) => update({ query })}
      />
      <select
        aria-label={t('shop')}
        value={filters.category}
        onChange={(e) => update({ category: e.target.value })}
      >
        {['all', 'fresh', 'frozen', 'gift'].map((k) => (
          <option key={k} value={k}>
            {t(k)}
          </option>
        ))}
      </select>
      <select
        aria-label={t('sort')}
        value={filters.sort}
        onChange={(e) => update({ sort: e.target.value })}
      >
        {['sort', 'low', 'high'].map((k) => (
          <option key={k} value={k}>
            {t(k)}
          </option>
        ))}
      </select>
      <label>
        {t('max')} · {money(filters.max ?? limit)}
        <input
          className="block w-full"
          type="range"
          min="0"
          max={limit}
          step="500"
          value={filters.max ?? limit}
          onChange={(e) => update({ max: Number(e.target.value) })}
        />
      </label>
      <button onClick={clear} className="link">
        {t('clear')}
      </button>
    </div>
  )
}
