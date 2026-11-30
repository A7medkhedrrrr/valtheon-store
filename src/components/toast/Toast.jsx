import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useCart } from '../../context/cart-context'
import './Toast.css'

function Toast() {
  const { t } = useTranslation()
  const { toast, closeToast } = useCart()
  if (!toast) return null

  return (
    <div className="toast" role="status" key={toast.key}>
      <span className="toast-text">
        {t('toast.added')} {toast.name}
        {toast.size !== 'One size' && `, ${t('toast.size')} ${toast.size}`}
      </span>
      <Link to="/cart" className="toast-link" onClick={closeToast}>
        {t('toast.viewBag')}
      </Link>
    </div>
  )
}

export default Toast
