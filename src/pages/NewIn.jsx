import { useTranslation } from 'react-i18next'
import ProductName from '../components/products/ProductName'
import ProductSwap from '../components/products/ProductSwap'
import { products, categories } from '../data/products'
import './pages.css'

function NewIn() {
  const { t } = useTranslation()

  return (
    <>
      <section className="page-head">
        <ProductName Name={t('newIn.title')} />
        <p className="page-sub">{t('newIn.subtitle')}</p>
      </section>

      {categories.map((c) => {
        const items = products.filter((p) => p.isNew && p.category === c.key)
        if (items.length === 0) return null
        return (
          <section className="Prod-section" key={c.key}>
            <ProductName Name={t(`home.${c.key}`)} />
            <div className="products-grid">
              {items.map((item) => (
                <ProductSwap key={item.id} product={item} />
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}

export default NewIn
