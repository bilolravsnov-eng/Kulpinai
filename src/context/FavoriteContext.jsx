import { FavoriteContext } from '../hooks/useFavorites'

import { useSaved } from '../hooks/data'
function useValue() {
  const [favorites, set] = useSaved('favorites:guest', [])
  return {
    favorites,
    toggle: (id) =>
      set((ids) =>
        ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
      ),
  }
}
export function FavoriteProvider({ children }) {
  return (
    <FavoriteContext.Provider value={useValue()}>
      {children}
    </FavoriteContext.Provider>
  )
}
