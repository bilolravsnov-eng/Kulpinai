import { useState } from 'react'
import { OrderContext } from '../hooks/useOrders'
import api from '../api'
import { useResource } from '../hooks/data'

function useValue() {
  const [owner] = useState(() => {
    const saved = localStorage.getItem('guestOrderId')
    if (saved) return saved
    const id =
      'guest-' +
      Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
    localStorage.setItem('guestOrderId', id)
    return id
  })
  const {
    data: orders,
    setData,
    ...state
  } = useResource('orders?owner=' + encodeURIComponent(owner))
  async function submit(order) {
    const { data } = await api.post('/orders', {
      ...order,
      owner,
      created: new Date().toISOString(),
      status: 'pending',
      demo: true,
    })
    setData((old) => [...old, data])
    return data
  }
  return {
    orders: orders.filter((order) => order.owner === owner),
    submit,
    ...state,
  }
}
export function OrderProvider({ children }) {
  return (
    <OrderContext.Provider value={useValue()}>{children}</OrderContext.Provider>
  )
}
