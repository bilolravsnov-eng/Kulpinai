import { useLanguage } from '../hooks/useLanguage'
export default function Photo({ product, ...props }) {
  const { language } = useLanguage()
  return (
    <img
      {...props}
      src={product.image}
      alt={product.name[language]}
      onError={(e) => {
        if (!e.target.src.endsWith('berry.svg')) e.target.src = '/berry.svg'
      }}
    />
  )
}
