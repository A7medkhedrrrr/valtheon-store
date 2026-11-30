import { Link, useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import ProductName from '../components/products/ProductName'
import ProductSwap from '../components/products/ProductSwap'
import { categories } from '../data/products'
import { useProducts } from '../hooks/useProducts'
import './pages.css'

function Shop() {
  const { t } = useTranslation()
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || 'all'
  const sort = params.get('sort') || 'featured'
  const q = (params.get('q') || '').trim()

  const { products: shown } = useProducts({ category: cat, sort, query: q })

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all' || value === 'featured') next.delete(key)
    else next.set(key, value)
    setParams(next)
  }

  return (
    <section className="Prod-section page">
      <ProductName Name={t('shop.title')} />

      <div className="shop-bar">
        <div className="filter-list">
          <button
            type="button"
            className={cat === 'all' ? 'filter active' : 'filter'}
            onClick={() => update('cat', 'all')}
          >
            {t('shop.all')}
          </button>
          {categories.map((c) => (
            <button
              key={c.key}
              type="button"
              className={cat === c.key ? 'filter active' : 'filter'}
              onClick={() => update('cat', c.key)}
            >
              {t(`shop.${c.key}`)}
            </button>
          ))}
        </div>

        <div className="shop-bar-right">
          <span className="result-count">
            {shown.length}{' '}
            {shown.length === 1 ? t('shop.item') : t('shop.items')}
          </span>
          <label className="sort-label">
            {t('shop.sortBy')}
            <select
              value={sort}
              onChange={(e) => update('sort', e.target.value)}
            >
              <option value="featured">{t('shop.featured')}</option>
              <option value="price-asc">{t('shop.priceAsc')}</option>
              <option value="price-desc">{t('shop.priceDesc')}</option>
            </select>
          </label>
        </div>
      </div>

      {q && (
        <p className="search-note">
          {t('shop.resultsFor')} “{q}”.{' '}
          <button
            type="button"
            className="text-link"
            onClick={() => update('q', '')}
          >
            {t('shop.clearSearch')}
          </button>
        </p>
      )}

      {shown.length > 0 ? (
        <div className="products-grid">
          {shown.map((item) => (
            <ProductSwap key={item.id} product={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>{t('shop.empty')}</p>
          <Link to="/shop" className="btn-dark">
            {t('shop.viewAll')}
          </Link>
        </div>
      )}
    </section>
  )
}

export default Shop
