import { useTranslation } from 'react-i18next'
export default function FAQ() {
  const { t } = useTranslation()
  return (
    <section className="blockSpace">
      <h2>{t('faq')}</h2>
      {[
        ['q1', 'a1'],
        ['q2', 'a2'],
        ['store', 'cold'],
      ].map(([q, a]) => (
        <details
          key={q}
          className="collapse collapse-plus border-b border-current/10"
        >
          <summary className="collapse-title font-bold">{t(q)}</summary>
          <p className="collapse-content">{t(a)}</p>
        </details>
      ))}
    </section>
  )
}
