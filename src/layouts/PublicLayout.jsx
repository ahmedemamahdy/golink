import { Outlet, Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Logo from '../components/Logo.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function PublicLayout() {
  const { t } = useLanguage()
  return (
    <div className="min-h-screen flex flex-col bg-bg-light">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-gray-100 bg-white">
        <div className="container-xl py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="muted mt-3 text-sm max-w-xs">{t('brand.tagline')}</p>
          </div>
          <div>
            <div className="font-semibold mb-3">Product</div>
            <ul className="space-y-2 muted">
              <li><Link to="/marketplace" className="hover:text-primary">{t('nav.marketplace')}</Link></li>
              <li><Link to="/pricing" className="hover:text-primary">{t('nav.pricing')}</Link></li>
              <li><Link to="/signup" className="hover:text-primary">{t('cta.creator')}</Link></li>
              <li><Link to="/signup?type=company" className="hover:text-primary">{t('cta.brand')}</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Company</div>
            <ul className="space-y-2 muted">
              <li><a href="#" className="hover:text-primary">About</a></li>
              <li><a href="#" className="hover:text-primary">Careers</a></li>
              <li><a href="#" className="hover:text-primary">Press</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Legal</div>
            <ul className="space-y-2 muted">
              <li><a href="#" className="hover:text-primary">Terms</a></li>
              <li><a href="#" className="hover:text-primary">Privacy</a></li>
              <li><a href="#" className="hover:text-primary">Compliance</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-100">
          <div className="container-xl py-4 text-xs muted">{t('landing.footerCopy')}</div>
        </div>
      </footer>
    </div>
  )
}
