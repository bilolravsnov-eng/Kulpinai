import { useState, useEffect } from 'react'
export function Toaster() {
  const [message, set] = useState('')
  useEffect(() => {
    let timer
    function display(e) {
      set(e.detail)
      clearTimeout(timer)
      timer = setTimeout(() => set(''), 2500)
    }
    window.addEventListener('notice', display)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('notice', display)
    }
  }, [])
  return (
    message && (
      <div role="status" className="toast toast-top toast-center z-[200]">
        <div className="alert">{message}</div>
      </div>
    )
  )
}
