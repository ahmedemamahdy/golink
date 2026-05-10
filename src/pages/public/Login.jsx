import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import Logo from '../../components/Logo.jsx'

export default function Login() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [tab, setTab] = useState('creator')

  const onSubmit = (e) => {
    e.preventDefault()
    navigate(tab === 'creator' ? '/dashboard' : '/company')
  }

  return (
    <div className="container-xl py-16 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Logo />
        </div>

        <div className="card p-8">
          <h1 className="text-2xl font-bold text-center">{t('auth.loginTitle')}</h1>
          <p className="muted text-sm text-center mt-1">{t('auth.loginSubtitle')}</p>

          <div className="mt-6 grid grid-cols-2 gap-1 bg-bg-light rounded-lg p-1">
            <button
              onClick={() => setTab('creator')}
              className={`py-2 rounded-md text-sm font-semibold transition-colors ${
                tab === 'creator' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary'
              }`}
            >
              {t('auth.creatorLogin')}
            </button>
            <button
              onClick={() => setTab('company')}
              className={`py-2 rounded-md text-sm font-semibold transition-colors ${
                tab === 'company' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary'
              }`}
            >
              {t('auth.companyLogin')}
            </button>
          </div>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="label">{t('auth.email')}</label>
              <div className="relative">
                <Mail className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                <input type="email" required className="input pl-9 rtl:pr-9 rtl:pl-3" defaultValue={tab === 'creator' ? 'sara@golink.kw' : 'brand@alshaya.com'} />
              </div>
            </div>
            <div>
              <label className="label">{t('auth.password')}</label>
              <div className="relative">
                <Lock className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
                <input type="password" required className="input pl-9 rtl:pr-9 rtl:pl-3" defaultValue="••••••••" />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              {t('nav.login')}
            </button>
          </form>

          <p className="text-sm text-center mt-6 muted">
            {t('auth.noAccount')}{' '}
            <Link to="/signup" className="text-primary font-semibold hover:underline">
              {t('auth.signUpLink')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
