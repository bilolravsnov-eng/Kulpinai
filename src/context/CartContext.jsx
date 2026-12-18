import { deliveryFees } from '../delivery'
import { CartContext } from '../hooks/useCart'
import { useProducts } from '../hooks/useProducts'
import { useState } from 'react'
import { useSaved } from '../hooks/data'
function useValue() {
  const { products } = useProducts()
  const [lines, set] = useSaved('cart:guest', [])
  const [area, setArea] = useState('city')
  const [open, show] = useState(false)
  const items = lines.flatMap((line) => {
    const product = products.find((p) => p.id === line.id)
    return product
      ? [{ ...line, product, cost: product.price * line.size * line.qty }]
      : []
  })
  function add(id, size, qty) {
    const key = id + '-' + size
    set((old) =>
      old.some((l) => l.key === key)
        ? old.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        : [...old, { id, size, qty, key }]
    )
  }
  function update(key, qty) {
    set((old) =>
      old
        .map((l) => (l.key === key ? { ...l, qty } : l))
        .filter((l) => l.qty > 0)
    )
  }
  return {
    area,
    setArea,
    fee: deliveryFees[area],
    items,
    add,
    update,
    clear: () => set([]),
    open,
    show,
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((n, i) => n + i.cost, 0),
    weight: items.reduce(
      (n, i) => n + (i.product.unit === 'kg' ? i.qty * i.size : 0),
      0
    ),
  }
}
export function CartProvider({ children }) {
  return (
    <CartContext.Provider value={useValue()}>{children}</CartContext.Provider>
  )
}
