import { useState, useMemo } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight, User, Building2 } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import Logo from '../../components/Logo.jsx'

export default function Signup() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initialType = params.get('type') === 'company' ? 'company' : null

  const [step, setStep] = useState(initialType ? 2 : 1)
  const [data, setData] = useState({
    type: initialType || '',
    name: '',
    email: '',
    phone: '',
    market: 'Kuwait',
    businessName: '',
    licenseNumber: '',
    civilId: '',
    maroofNumber: '',
    crNumber: '',
    vatNumber: '',
    city: '',
    industry: '',
    companySize: '1-10',
    website: ''
  })

  const totalSteps = 5
  const update = (k, v) => setData((d) => ({ ...d, [k]: v }))

  const finish = () => {
    navigate(data.type === 'company' ? '/company' : '/dashboard')
  }

  const isCreatorKW = data.type === 'creator' && data.market === 'Kuwait'
  const isCreatorKSA = data.type === 'creator' && data.market === 'Saudi Arabia'

  const stepLabel = useMemo(
    () => ['Account', 'Basic Info', 'Market', 'Profile', 'Review'][step - 1],
    [step]
  )

  return (
    <div className="container-xl py-12 flex items-start justify-center">
      <div className="w-full max-w-xl">
        <div className="flex justify-center mb-8">
          <Logo />
        </div>

        <div className="card p-6 md:p-8">
          {/* Stepper */}
          <div className="flex items-center justify-between mb-6">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="flex-1 flex items-center">
                <div
                  className={`h-8 w-8 rounded-full inline-flex items-center justify-center text-xs font-bold border-2 ${
                    n < step
                      ? 'bg-primary border-primary text-white'
                      : n === step
                      ? 'bg-white border-primary text-primary'
                      : 'bg-white border-gray-300 text-gray-400'
                  }`}
                >
                  {n < step ? <Check size={14} /> : n}
                </div>
                {n < 5 && (
                  <div
                    className={`flex-1 h-1 mx-1 rounded ${n < step ? 'bg-primary' : 'bg-gray-200'}`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="text-xs muted">Step {step} of {totalSteps} · {stepLabel}</div>
          <h1 className="text-xl font-bold mt-1">{t('auth.signupTitle')}</h1>

          <div className="mt-6">
            {step === 1 && (
              <div>
                <p className="muted mb-4">{t('auth.accountType')}</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      update('type', 'creator')
                      setStep(2)
                    }}
                    className={`card p-5 text-left hover:border-primary transition-colors ${
                      data.type === 'creator' ? 'border-primary border-2' : ''
                    }`}
                  >
                    <User className="text-primary mb-3" size={28} />
                    <div className="font-bold">{t('cta.creator')}</div>
                    <div className="text-sm muted mt-1">Build a profile, issue invoices, get booked.</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      update('type', 'company')
                      setStep(2)
                    }}
                    className={`card p-5 text-left hover:border-primary transition-colors ${
                      data.type === 'company' ? 'border-primary border-2' : ''
                    }`}
                  >
                    <Building2 className="text-primary mb-3" size={28} />
                    <div className="font-bold">{t('cta.brand')}</div>
                    <div className="text-sm muted mt-1">Discover creators, run campaigns with escrow.</div>
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="label">{data.type === 'company' ? t('auth.companyName') : t('auth.fullName')}</label>
                  <input className="input" value={data.name} onChange={(e) => update('name', e.target.value)} required />
                </div>
                {data.type === 'company' && (
                  <div className="sm:col-span-2">
                    <label className="label">{t('auth.contactPerson')}</label>
                    <input className="input" />
                  </div>
                )}
                <div>
                  <label className="label">{t('auth.email')}</label>
                  <input type="email" className="input" value={data.email} onChange={(e) => update('email', e.target.value)} required />
                </div>
                <div>
                  <label className="label">{t('auth.phone')}</label>
                  <input className="input" placeholder="+965 …" value={data.phone} onChange={(e) => update('phone', e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label">{t('auth.password')}</label>
                  <input type="password" className="input" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <p className="muted mb-4">{t('auth.market')}</p>
                <div className="grid grid-cols-2 gap-4">
                  {['Kuwait', 'Saudi Arabia'].map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => update('market', m)}
                      className={`card p-5 flex items-center gap-3 hover:border-primary ${
                        data.market === m ? 'border-2 border-primary' : ''
                      }`}
                    >
                      <span className="text-3xl">{m === 'Kuwait' ? '🇰🇼' : '🇸🇦'}</span>
                      <div className="text-left">
                        <div className="font-bold">{m}</div>
                        <div className="text-xs muted">{t('auth.marketLocked')}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.type === 'creator' && (
                  <>
                    <div className="sm:col-span-2">
                      <label className="label">Business Name</label>
                      <input className="input" value={data.businessName} onChange={(e) => update('businessName', e.target.value)} />
                    </div>
                    {isCreatorKW && (
                      <>
                        <div>
                          <label className="label">Commercial License Number</label>
                          <input className="input" value={data.licenseNumber} onChange={(e) => update('licenseNumber', e.target.value)} />
                        </div>
                        <div>
                          <label className="label">Civil ID Number</label>
                          <input className="input" value={data.civilId} onChange={(e) => update('civilId', e.target.value)} />
                        </div>
                      </>
                    )}
                    {isCreatorKSA && (
                      <>
                        <div>
                          <label className="label">Maroof Number</label>
                          <input className="input" value={data.maroofNumber} onChange={(e) => update('maroofNumber', e.target.value)} />
                        </div>
                        <div>
                          <label className="label">CR Number</label>
                          <input className="input" value={data.crNumber} onChange={(e) => update('crNumber', e.target.value)} />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="label">VAT Number</label>
                          <input className="input" value={data.vatNumber} onChange={(e) => update('vatNumber', e.target.value)} />
                        </div>
                      </>
                    )}
                    <div className="sm:col-span-2">
                      <label className="label">City</label>
                      <input className="input" value={data.city} onChange={(e) => update('city', e.target.value)} />
                    </div>
                  </>
                )}
                {data.type === 'company' && (
                  <>
                    <div>
                      <label className="label">Industry</label>
                      <select className="input" value={data.industry} onChange={(e) => update('industry', e.target.value)}>
                        <option>Retail</option>
                        <option>F&B</option>
                        <option>Tech</option>
                        <option>Beauty</option>
                        <option>Telecom</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="label">Company Size</label>
                      <select className="input" value={data.companySize} onChange={(e) => update('companySize', e.target.value)}>
                        <option>1-10</option>
                        <option>11-50</option>
                        <option>51-200</option>
                        <option>200+</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="label">Website URL</label>
                      <input className="input" placeholder="https://…" value={data.website} onChange={(e) => update('website', e.target.value)} />
                    </div>
                  </>
                )}
              </div>
            )}

            {step === 5 && (
              <div>
                <p className="muted mb-4">{t('auth.confirmation')}</p>
                <div className="bg-bg-light rounded-lg p-4 text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="muted">Account</span>
                    <span className="font-semibold capitalize">{data.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="muted">Name</span>
                    <span className="font-semibold">{data.name || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="muted">Email</span>
                    <span className="font-semibold">{data.email || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="muted">Market</span>
                    <span className="font-semibold">{data.market}</span>
                  </div>
                  {data.type === 'creator' && (
                    <div className="flex justify-between">
                      <span className="muted">Business</span>
                      <span className="font-semibold">{data.businessName || '—'}</span>
                    </div>
                  )}
                </div>
                <button type="button" onClick={finish} className="btn-primary w-full justify-center mt-6">
                  {t('auth.createAccount')}
                </button>
              </div>
            )}
          </div>

          {/* Nav */}
          {step !== 1 && step !== 5 && (
            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="btn-ghost btn-sm"
              >
                <ChevronLeft size={16} className="rtl-flip" /> {t('cta.back')}
              </button>
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
                className="btn-primary btn-sm"
              >
                {t('cta.next')} <ChevronRight size={16} className="rtl-flip" />
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-sm muted mt-6">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="text-primary font-semibold hover:underline">
            {t('auth.loginLink')}
          </Link>
        </p>
      </div>
    </div>
  )
}
