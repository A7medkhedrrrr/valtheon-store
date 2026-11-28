import { useEffect, useMemo, useState } from 'react'
import { getProduct, products } from '../data/products'

export function useProductDetails(id) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 150)
    return () => clearTimeout(timer)
  }, [id])

  const product = useMemo(() => getProduct(id), [id])

  const related = useMemo(() => {
    if (!product) return []
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4)
  }, [product])

  return { product, related, loading }
}