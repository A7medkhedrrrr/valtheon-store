import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useCart } from '../../context/cart-context'

function ProductSwap({ product }) {
  const { t } = useTranslation()
  const { addItem } = useCart()
  const [picking, setPicking] = useState(false)
  const [hovered, setHovered] = useState(false)
  const oneSize = product.sizes.length === 1

  const handlePlus = () => {
    if (oneSize) {
      addItem(product, product.sizes[0])
    } else {
      setPicking((open) => !open)
    }
  }

  const handleSize = (size) => {
    addItem(product, size)
    setPicking(false)
  }

  const displayImg =
    hovered && product.images?.[1] ? product.images[1] : product.image

  return (
    <div
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setPicking(false)
      }}
    >
      {product.tag && <span className="product-tag">{product.tag}</span>}

      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-wrapper">
          <img src={displayImg} alt={product.name} />
        </div>

        <div className="product-info">
          <h3 className="product-title">{product.name}</h3>
          {product.price && <p className="product-price">${product.price}</p>}
        </div>
      </Link>

      <button
        type="button"
        className="quick-add"
        onClick={handlePlus}
        aria-label={`Add ${product.name} to bag`}
        aria-expanded={picking}
      >
        {picking ? '×' : '+'}
      </button>

      {picking && (
        <div className="quick-sizes">
          <p className="quick-sizes-label">{t('product.quickSize')}</p>
          <div className="quick-sizes-list">
            {product.sizes.map((size) => (
              <button key={size} type="button" onClick={() => handleSize(size)}>
                {size}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductSwap
