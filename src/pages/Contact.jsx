import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Send, Clock, LoaderCircle } from 'lucide-react'
import ContactCard from '../components/ContactCard'
import LocationMap from '../components/LocationMap'
import Fields from '../components/Fields'
import toast from 'react-hot-toast'
import api from '../api'
import { valid } from '../validate'
export default function Contact() {
  const { t } = useTranslation()
  const [busy, set] = useState(false)
  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form))
    if (!valid(data)) return toast.error(t('invalid'))
    set(true)
    try {
      await api.post('/messages', data)
      form.reset()
      toast.success(t('sent'))
    } catch {
      toast.error(t('error'))
    } finally {
      set(false)
    }
  }
  return (
    <section className="wrap page">
      <h1>{t('contact')}</h1>
      <div className="columns">
        <div className="sheet">
          {[import.meta.env.VITE_PHONE_1, import.meta.env.VITE_PHONE_2].map(
            (n, i) => (
              <ContactCard key={i} number={n} />
            )
          )}
          <div className="line">
            <Send />
            {t('telegram')} · <a className="link" href="https://t.me/Ravshanov_0001" target="_blank" rel="noopener noreferrer">@Ravshanov_0001</a>
          </div>
          <div className="line">
            <Clock />
            {t('hours')} · 05:00–19:00
          </div>
          <LocationMap />
        </div>
        <form onSubmit={send} noValidate>
          <Fields contact />
          <button disabled={busy} className="pill">
            {busy ? <LoaderCircle className="animate-spin" /> : <Send />}
            {t('send')}
          </button>
        </form>
      </div>
    </section>
  )
}
