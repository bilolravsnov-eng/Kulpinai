import { useTranslation } from 'react-i18next'
import { MapPin } from 'lucide-react'
export default function LocationMap() {
  const { t } = useTranslation()
  return (
    <div className="map">
      <MapPin />
      {t('location')} · {t('soon')}
    </div>
  )
}
