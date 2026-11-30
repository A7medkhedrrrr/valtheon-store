import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import ProductName from '../components/products/ProductName'
import ProductSwap from '../components/products/ProductSwap'
import { useCart } from '../context/cart-context'
import { useProductDetails } from '../hooks/useProductDetails'
import NotFound from './NotFound'
import './pages.css'

function Product() {
  const { id } = useParams()
  const { product, related } = useProductDetails(id)

  if (!product) return <NotFound />
  return <ProductView key={product.id} product={product} related={related} />
}

function ProductView({ product, related }) {
  const { t } = useTranslation()
  const { addItem } = useCart()
  const [active, setActive] = useState(0)
  const oneSize = product.sizes.length === 1
  const [size, setSize] = useState(oneSize ? product.sizes[0] : null)
  const [missing, setMissing] = useState(false)

  const add = () => {
    if (!size) {
      setMissing(true)
      return
    }
    addItem(product, size)
  }

  return (
    <>
      <section className="product-page">
        <div className="gallery">
          <div className="thumbs">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                className={i === active ? 'thumb active' : 'thumb'}
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
          <div className="gallery-main">
            <img src={product.images[active]} alt={product.name} />
          </div>
        </div>

        <div className="product-detail">
          <p className="crumbs">
            <Link to="/shop">{t('shop.title')}</Link> /{' '}
            <Link to={`/shop?cat=${product.category}`}>
              {t(`shop.${product.category}`)}
            </Link>
          </p>
          <h1>{product.name}</h1>
          <p className="detail-price">${product.price}</p>
          <p className="detail-desc">{product.description}</p>

          {!oneSize && (
            <div className="size-block">
              <p className="size-label">
                {t('product.size')}{' '}
                {missing && (
                  <span className="size-error">{t('product.chooseSize')}</span>
                )}
              </p>
              <div className="size-list">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={s === size ? 'size active' : 'size'}
                    onClick={() => {
                      setSize(s)
                      setMissing(false)
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button type="button" className="btn-dark wide" onClick={add}>
            {t('product.addToBag')}
          </button>

          <div className="detail-info">
            <details open>
              <summary>{t('product.details')}</summary>
              <ul>
                <li>{product.material}</li>
                <li>{product.fit}</li>
                <li>{product.care}</li>
              </ul>
            </details>
            <details>
              <summary>{t('product.delivery')}</summary>
              <p>{t('product.deliveryText')}</p>
            </details>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="Prod-section">
          <ProductName Name={t('product.related')} />
          <div className="products-grid">
            {related.map((item) => (
              <ProductSwap key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export default Product
