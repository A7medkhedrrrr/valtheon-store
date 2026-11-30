import { useTranslation } from 'react-i18next'
import Hero from '../components/hero/Hero'
import ProductName from '../components/products/ProductName'
import ProductSwap from '../components/products/ProductSwap'
import { getProducts } from '../data/products'

function Home() {
  const { t } = useTranslation()

  const ProductsDataM = getProducts([
    'wool-zip-jacket',
    'selvedge-jeans',
    'chelsea-boot',
    'wool-overcoat',
  ])
  const ProductsDataW = getProducts([
    'camel-coat',
    'chunky-knit',
    'crossbody-bag',
    'pleated-skirt',
  ])
  const ProductsDataK = getProducts([
    'kids-zip-jacket',
    'kids-hoodie',
    'kids-sneakers',
    'kids-beanie',
  ])

  return (
    <>
      <section className="Hero-section">
        <Hero />
      </section>
      <section className="Prod-section">
        <ProductName Name={t('home.men')} />
        <div className="products-grid">
          {ProductsDataM.map((item) => (
            <ProductSwap key={item.id} product={item} />
          ))}
        </div>
      </section>
      <section className="Prod-section">
        <ProductName Name={t('home.women')} />
        <div className="products-grid">
          {ProductsDataW.map((item) => (
            <ProductSwap key={item.id} product={item} />
          ))}
        </div>
      </section>
      <section className="Prod-section">
        <ProductName Name={t('home.kids')} />
        <div className="products-grid">
          {ProductsDataK.map((item) => (
            <ProductSwap key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
