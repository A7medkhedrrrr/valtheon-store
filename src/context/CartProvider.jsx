import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context'
import { getProduct } from '../data/products'

const STORAGE_KEY = 'valtheon-cart'

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function CartProvider({ children }) {
  // we only store { id, size, qty }; name, price and image come from the product data
  const [lines, setLines] = useState(loadCart)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // storage can be blocked, the cart still works for this visit
    }
  }, [lines])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const addItem = useCallback((product, size, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === product.id && l.size === size)
      if (found) {
        return prev.map((l) => (l === found ? { ...l, qty: l.qty + qty } : l))
      }
      return [...prev, { id: product.id, size, qty }]
    })
    setToast({ name: product.name, size, key: Date.now() })
  }, [])

  const setQty = useCallback((id, size, qty) => {
    setLines((prev) =>
      prev
        .map((l) => (l.id === id && l.size === size ? { ...l, qty } : l))
        .filter((l) => l.qty > 0)
    )
  }, [])

  const removeItem = useCallback((id, size) => {
    setLines((prev) => prev.filter((l) => !(l.id === id && l.size === size)))
  }, [])

  const value = useMemo(() => {
    const items = lines
      .map((l) => ({ ...l, product: getProduct(l.id) }))
      .filter((l) => l.product)
    const count = items.reduce((sum, l) => sum + l.qty, 0)
    const total = items.reduce((sum, l) => sum + l.qty * l.product.price, 0)
    return {
      items,
      count,
      total,
      addItem,
      setQty,
      removeItem,
      toast,
      closeToast: () => setToast(null),
    }
  }, [lines, toast, addItem, setQty, removeItem])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
