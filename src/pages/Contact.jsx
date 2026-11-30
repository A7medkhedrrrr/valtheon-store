import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ProductName from '../components/products/ProductName'
import './pages.css'

const topics = ['Order', 'Sizing', 'Returns', 'Something else']

function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: topics[0],
    message: '',
  })
  const [sent, setSent] = useState(false)

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="page-head">
        <ProductName Name={t('contact.title')} />
        <p className="page-sub">{t('contact.subtitle')}</p>
      </section>

      <section className="contact">
        <div className="contact-info">
          <div>
            <h3>{t('contact.email')}</h3>
            <p>support@valtheon.com</p>
          </div>
          <div>
            <h3>{t('contact.phone')}</h3>
            <p>+20 100 000 0000</p>
          </div>
          <div>
            <h3>{t('contact.hours')}</h3>
            <p>{t('contact.hoursText')}</p>
          </div>
          <div>
            <h3>{t('contact.returns')}</h3>
            <p>{t('contact.returnsText')}</p>
          </div>
        </div>

        {sent ? (
          <div className="contact-done">
            <h3>
              {t('contact.thanks')}, {form.name || 'there'}.
            </h3>
            <p>
              {t('contact.sentText')} {form.email}.
            </p>
            <button
              type="button"
              className="btn-light"
              onClick={() => {
                setSent(false)
                setForm({ name: '', email: '', topic: topics[0], message: '' })
              }}
            >
              {t('contact.sendAnother')}
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <label>
              {t('contact.name')}
              <input name="name" value={form.name} onChange={change} required />
            </label>
            <label>
              {t('contact.email')}
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={change}
                required
              />
            </label>
            <label>
              {t('contact.topic')}
              <select name="topic" value={form.topic} onChange={change}>
                {topics.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </label>
            <label>
              {t('contact.message')}
              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={change}
                required
              />
            </label>
            <button type="submit" className="btn-dark">
              {t('contact.send')}
            </button>
          </form>
        )}
      </section>
    </>
  )
}

export default Contact
