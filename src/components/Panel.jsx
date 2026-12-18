import { useTranslation } from 'react-i18next'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
export default function Panel({ children, close, drawer = false }) {
  const { t } = useTranslation()
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
      className={drawer ? 'drawerPanel' : 'modalPanel'}
    >
      <div className="panelBody">
        <button className="cross" onClick={close} aria-label={t('close')}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}
