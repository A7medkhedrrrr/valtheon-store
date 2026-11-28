import { useEffect, useMemo, useState } from 'react'
import { products } from '../data/products'

const sorters = {
  featured: null,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
}

export function useProducts({ category = 'all', sort = 'featured', query = '' } = {}) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 150)
    return () => clearTimeout(timer)
  }, [category, sort, query])

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => category === 'all' || p.category === category)

    const term = query.trim().toLowerCase()
    if (term) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      )
    }

    if (sorters[sort]) {
      result = [...result].sort(sorters[sort])
    }

    return result
  }, [category, sort, query])

  return { products: filteredProducts, loading }
}