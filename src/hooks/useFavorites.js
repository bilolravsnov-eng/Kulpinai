import { createContext, useContext } from 'react'
export const FavoriteContext = createContext(null)
export function useFavorites() {
  return useContext(FavoriteContext)
}
