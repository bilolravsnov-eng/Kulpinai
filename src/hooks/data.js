import { useEffect, useState } from 'react'
import api from '../api'
export function useSaved(key, initial) {
  const [value, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [value, key])
  return [value, set]
}
export function useResource(path) {
  const [data, setData] = useState([])
  const [status, set] = useState('loading')
  const [version, refresh] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    api
      .get('/' + path, { signal: controller.signal })
      .then((r) => {
        if (!Array.isArray(r.data)) throw Error()
        setData(r.data)
        set('ready')
      })
      .catch(() => {
        if (!controller.signal.aborted) set('error')
      })
    return () => controller.abort()
  }, [path, version])
  return {
    data,
    setData,
    status,
    retry: () => {
      set('loading')
      refresh((n) => n + 1)
    },
  }
}
