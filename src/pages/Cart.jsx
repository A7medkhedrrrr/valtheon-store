import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import ProductName from '../components/products/ProductName'
import { useCart } from '../context/cart-context'
import './pages.css'

function Cart() {
  const { t } = useTranslation()
  const { items, count, total, setQty, removeItem } = useCart()
  const [note, setNote] = useState(false)

  return (
    <>
      <section className="page-head">
        <ProductName Name={t('cart.title')} />
        {count > 0 && (
          <p className="page-sub">
            {count} {count === 1 ? t('shop.item') : t('shop.items')}
          </p>
        )}
      </section>

      {items.length === 0 ? (
        <section className="empty-state">
          <p>{t('cart.empty')}</p>
          <Link to="/shop" className="btn-dark">
            {t('cart.continue')}
          </Link>
        </section>
      ) : (
        <section className="cart">
          <ul className="cart-list">
            {items.map(({ product, size, qty }) => (
              <li className="cart-row" key={`${product.id}-${size}`}>
                <Link to={`/product/${product.id}`} className="cart-thumb">
                  <img src={product.image} alt={product.name} />
                </Link>

                <div className="cart-main">
                  <Link to={`/product/${product.id}`} className="cart-name">
                    {product.name}
                  </Link>
                  {size !== 'One size' && (
                    <p className="cart-meta">
                      {t('product.size')} {size}
                    </p>
                  )}
                  <p className="cart-meta">${product.price}</p>

                  <div className="cart-actions">
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => setQty(product.id, size, qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(product.id, size, qty + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => removeItem(product.id, size)}
                    >
                      {t('cart.remove')}
                    </button>
                  </div>
                </div>

                <p className="cart-line-total">${product.price * qty}</p>
              </li>
            ))}
          </ul>

          <aside className="cart-summary">
            <h3>{t('cart.summary')}</h3>
            <div className="summary-row">
              <span>{t('cart.subtotal')}</span>
              <span>${total}</span>
            </div>
            <div className="summary-row">
              <span>{t('cart.delivery')}</span>
              <span>{t('cart.free')}</span>
            </div>
            <div className="summary-row total">
              <span>{t('cart.total')}</span>
              <span>${total}</span>
            </div>
            <button
              type="button"
              className="btn-dark wide"
              onClick={() => setNote(true)}
            >
              {t('cart.checkout')}
            </button>
            {note && <p className="summary-note">{t('cart.checkoutNote')}</p>}
            <Link to="/shop" className="text-link summary-link">
              {t('cart.continue')}
            </Link>
          </aside>
        </section>
      )}
    </>
  )
}

export default Cart
