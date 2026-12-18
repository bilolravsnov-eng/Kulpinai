import { createContext, useContext } from 'react'
export const OrderContext = createContext(null)
export function useOrders() {
  return useContext(OrderContext)
}
