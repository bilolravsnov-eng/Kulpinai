import { useSyncExternalStore } from 'react'
const listeners = new Set()
const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
export const initReactI18next = {}
const engine = {
  use() {
    return this
  },
  init({ resources, lng }) {
    this.language = lng
    this.resources = resources
  },
  changeLanguage(lng) {
    this.language = lng
    listeners.forEach((fn) => fn())
  },
  t: (key) => engine.resources[engine.language].translation[key] ?? key,
}
export function useTranslation() {
  useSyncExternalStore(subscribe, () => engine.language)
  return { t: engine.t, i18n: engine }
}
export default engine
