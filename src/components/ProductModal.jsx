import ProductCard from '../components/ProductCard'
import Panel from '../components/Panel'
export default function ProductModal({ product, close }) {
  return (
    <Panel close={close}>
      <ProductCard product={product} close={close} />
    </Panel>
  )
}
