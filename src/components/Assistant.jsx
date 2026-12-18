/* global __CHAT_ENABLED__ */
import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Sparkles, SendHorizontal, X, RotateCcw } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import { useCart } from '../hooks/useCart'
import { useLanguage } from '../hooks/useLanguage'
import { answer } from '../assistant'

export default function Assistant() {
  const { t } = useTranslation()
  const { products } = useProducts()
  const { language } = useLanguage()
  const { total } = useCart()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [pending, setPending] = useState(false)
  const [draft, setDraft] = useState('')
  const panel = useRef(null)
  const input = useRef(null)
  const log = useRef(null)
  useEffect(() => {
    if (open) {
      panel.current.showModal()
      input.current.focus()
    }
  }, [open])
  useEffect(() => {
    if (open) log.current.scrollTop = log.current.scrollHeight
  }, [messages, open, pending])
  async function ask(text) {
    const question = text.trim()
    if (!question || pending) return
    setDraft('')
    setMessages((old) => [...old, { user: true, text: question }])
    let reply = answer(question, { products, language, t, total })
    if (!reply && __CHAT_ENABLED__) {
      setPending(true)
      try {
        const response = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, language }),
          signal: AbortSignal.timeout(16000),
        })
        if (response.ok) reply = (await response.json()).reply
      } catch {
        reply = null
      } finally {
        setPending(false)
      }
    }
    setMessages((old) => [...old, { text: reply || t('chatLimit') }])
    input.current?.focus()
  }
  return (
    <>
      <button
        className="aiLaunch"
        aria-label={t('assistant')}
        onClick={() => setOpen(true)}
      >
        <Sparkles />
      </button>
      {open && (
        <dialog
          ref={panel}
          className="aiPanel"
          aria-label={t('assistant')}
          onCancel={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === panel.current) setOpen(false)
          }}
        >
          <div className="aiBody">
            <div className="flex items-center gap-3">
              <Sparkles color="#83adff" />
              <b className="mr-auto">{t('assistant')}</b>
              <button
                disabled={pending}
                aria-label={t('resetChat')}
                onClick={() => {
                  setMessages([])
                  setDraft('')
                }}
              >
                <RotateCcw size={18} />
              </button>
              <button aria-label={t('close')} onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>
            <div className="aiLog" role="log" ref={log}>
              {!messages.length ? (
                <div className="aiWelcome">
                  <strong>{t('hello')}</strong>
                  <h3>{t('help')}</h3>
                  <b>{t('tryChat')}</b>
                  {['cheapQ', 'giftQ', 'deliveryQ'].map((key) => (
                    <button key={key} onClick={() => ask(t(key))}>
                      {t(key)}
                    </button>
                  ))}
                </div>
              ) : (
                messages.map((m, i) => (
                  <div key={i} className={m.user ? 'aiQuestion' : 'aiAnswer'}>
                    {m.text}
                  </div>
                ))
              )}
              {pending && <span className="loading loading-dots" />}
            </div>
            <form
              className="aiForm"
              onSubmit={(e) => {
                e.preventDefault()
                ask(draft)
              }}
            >
              <input
                ref={input}
                value={draft}
                maxLength={400}
                aria-label={t('ask')}
                placeholder={t('ask')}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button
                disabled={pending || !draft.trim()}
                aria-label={t('send')}
              >
                <SendHorizontal size={20} />
              </button>
            </form>
            <small>{t(__CHAT_ENABLED__ ? 'chatNotice' : 'localChat')}</small>
          </div>
        </dialog>
      )}
    </>
  )
}
