import catalog from 'virtual:catalog'
import { ProductContext } from '../hooks/useProducts'
import { useResource } from '../hooks/data'

function useValue() {
  const { data: products, ...state } = useResource('products')
  return { products: state.status === 'error' ? catalog : products, ...state }
}
export function ProductProvider({ children }) {
  return (
    <ProductContext.Provider value={useValue()}>
      {children}
    </ProductContext.Provider>
  )
}
