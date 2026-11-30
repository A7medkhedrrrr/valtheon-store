import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CiSearch, CiBag1 } from 'react-icons/ci'
import { useCart } from '../../context/cart-context'
import logo from '../../assets/logo.png'
import './Nav.css'

function Nav() {
  const { t, i18n } = useTranslation()
  const { count: cartCount } = useCart()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const currentLang = i18n.resolvedLanguage?.slice(0, 2) || 'en'

  const search = (e) => {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setQuery('')
  }

  return (
    <header className="nav-wrapper">
      <nav className="nav-container">
        <div className="nav-links">
          <NavLink to="/" className="nav-item">
            {t('nav.home')}
          </NavLink>
          <NavLink to="/shop" className="nav-item">
            {t('nav.shop')}
          </NavLink>
          <NavLink to="/NewIn" className="nav-item">
            {t('nav.newIn')}
          </NavLink>
          <NavLink to="/contact" className="nav-item">
            {t('nav.contact')}
          </NavLink>
        </div>

        <div className="logo">
          <Link to="/">
            <img src={logo} alt="VALTHEON" />
          </Link>
        </div>

        <div className="nav-actions">
          <form className="nav-search-form" onSubmit={search}>
            <CiSearch className="search-icon" />
            <input
              type="text"
              placeholder={t('nav.search')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
          </form>

          <select
            value={currentLang}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            aria-label="Select language"
            className="lang-select"
          >
            <option value="en">EN</option>
            <option value="de">DE</option>
            <option value="ar">AR</option>
          </select>

          <Link to="/cart" className="cart-btn" aria-label={t('nav.bag')}>
            <CiBag1 className="cart-icon" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Nav
