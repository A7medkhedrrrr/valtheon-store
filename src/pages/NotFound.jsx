import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import './pages.css'

function NotFound() {
  const { t } = useTranslation()

  return (
    <section className="empty-state">
      <p>{t('notFound.text')}</p>
      <Link to="/" className="btn-dark">
        {t('notFound.back')}
      </Link>
    </section>
  )
}

export default NotFound
