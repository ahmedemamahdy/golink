import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, X, Sparkles } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

function FeatureRow({ label, values }) {
  return (
    <tr className="border-t border-gray-100">
      <td className="py-3 px-3 text-sm font-medium text-text-primary">{label}</td>
      {values.map((v, i) => (
        <td key={i} className="py-3 px-3 text-center text-sm">
          {v === true ? (
            <Check className="inline text-green-600" size={18} />
          ) : v === false ? (
            <X className="inline text-gray-300" size={18} />
          ) : (
            <span className="font-semibold">{v}</span>
          )}
        </td>
      ))}
    </tr>
  )
}

function PriceCard({ tier, price, period, qualNote, highlight, footnote, ctaTo = '/signup' }) {
  const { t } = useLanguage()
  return (
    <div
      className={`card p-6 flex flex-col ${
        highlight ? 'border-2 border-accent shadow-card-hover relative' : ''
      }`}
    >
      {highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
          <Sparkles size={12} /> 25% OFF
        </span>
      )}
      <div className="text-sm font-semibold uppercase tracking-wider text-secondary">{tier}</div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-4xl font-extrabold">{price}</span>
        {period && <span className="muted text-sm">{period}</span>}
      </div>
      {qualNote && (
        <div className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded p-2 mt-3">
          {qualNote}
        </div>
      )}
      <Link to={ctaTo} className={`mt-4 ${highlight ? 'btn-accent' : 'btn-primary'} w-full justify-center`}>
        {t('cta.getStarted')}
      </Link>
      {footnote && <div className="text-xs muted mt-3">{footnote}</div>}
    </div>
  )
}

export default function Pricing() {
  const { t } = useLanguage()
  const [audience, setAudience] = useState('creators')
  const [annual, setAnnual] = useState(false)

  // Creator pricing
  const proPrice = annual ? '$8' : '$10'
  const advPrice = annual ? '$6' : '$7.50'

  const creatorFeatures = t('pricing.feature')
  const creatorRows = [
    { label: creatorFeatures.bioLink, values: ['Full', 'Full', 'Full'] },
    { label: creatorFeatures.socialLinks, values: ['5', 'Unlimited', 'Unlimited'] },
    { label: creatorFeatures.customLinks, values: ['3', '10', '10'] },
    { label: creatorFeatures.invoices, values: ['3 / month', 'Unlimited', 'Unlimited'] },
    { label: creatorFeatures.complianceBadge, values: [false, true, true] },
    { label: creatorFeatures.archive, values: [false, true, true] },
    { label: creatorFeatures.clientDb, values: [false, true, true] },
    { label: creatorFeatures.analytics, values: ['Basic', 'Full', 'Full'] },
    { label: creatorFeatures.export, values: [false, true, true] },
    { label: creatorFeatures.accountManager, values: [false, true, true] }
  ]

  const companyRows = [
    { label: creatorFeatures.companyProfile, values: [true, true] },
    { label: creatorFeatures.marketplaceBrowse, values: ['5 views/day', 'Unlimited'] },
    { label: creatorFeatures.campaignBriefs, values: ['1 / month', 'Unlimited'] },
    { label: creatorFeatures.bookingEscrow, values: [true, true] },
    { label: creatorFeatures.advancedAnalytics, values: [false, true] },
    { label: creatorFeatures.priorityMatching, values: [false, true] },
    { label: creatorFeatures.dedicatedSupport, values: [false, true] }
  ]

  return (
    <div className="container-xl section">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="h1">{t('pricing.title')}</h1>
        <p className="muted mt-3">{t('pricing.subtitle')}</p>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="inline-flex bg-white rounded-full p-1 border border-gray-200 shadow-card">
          <button
            onClick={() => setAudience('creators')}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
              audience === 'creators' ? 'bg-primary text-white' : 'text-text-secondary'
            }`}
          >
            {t('pricing.forCreators')}
          </button>
          <button
            onClick={() => setAudience('companies')}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
              audience === 'companies' ? 'bg-primary text-white' : 'text-text-secondary'
            }`}
          >
            {t('pricing.forCompanies')}
          </button>
        </div>
      </div>

      {audience === 'creators' && (
        <>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className={`text-sm ${!annual ? 'font-bold text-text-primary' : 'muted'}`}>
              {t('pricing.monthly')}
            </span>
            <button
              onClick={() => setAnnual((a) => !a)}
              className={`relative w-12 h-6 rounded-full transition-colors ${annual ? 'bg-primary' : 'bg-gray-300'}`}
              aria-label="Toggle annual"
            >
              <span
                className={`absolute top-0.5 ${annual ? 'left-7 rtl:right-7 rtl:left-auto' : 'left-0.5 rtl:right-0.5 rtl:left-auto'} h-5 w-5 bg-white rounded-full transition-all`}
              />
            </button>
            <span className={`text-sm ${annual ? 'font-bold text-text-primary' : 'muted'}`}>
              {t('pricing.annual')}
            </span>
            <span className="badge-green badge ml-1 rtl:mr-1 rtl:ml-0">{t('pricing.annualBadge')}</span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <PriceCard
              tier={t('pricing.free')}
              price={t('pricing.free')}
              period={t('pricing.forever')}
            />
            <PriceCard
              tier={t('pricing.professional')}
              price={proPrice}
              period={t('pricing.perMonth')}
            />
            <PriceCard
              tier={t('pricing.advocate')}
              price={advPrice}
              period={t('pricing.perMonth')}
              qualNote={t('pricing.advocateNote')}
              highlight
            />
          </div>

          <div className="card mt-10 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-bg-light">
                  <th className="py-4 px-3 text-left text-sm font-bold">Features</th>
                  <th className="py-4 px-3 text-center text-sm font-bold">{t('pricing.free')}</th>
                  <th className="py-4 px-3 text-center text-sm font-bold">{t('pricing.professional')}</th>
                  <th className="py-4 px-3 text-center text-sm font-bold">{t('pricing.advocate')}</th>
                </tr>
              </thead>
              <tbody>
                {creatorRows.map((r, i) => (
                  <FeatureRow key={i} label={r.label} values={r.values} />
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {audience === 'companies' && (
        <>
          <div className="grid md:grid-cols-2 gap-6 mt-10 max-w-3xl mx-auto">
            <PriceCard tier={t('pricing.starter')} price={t('pricing.free')} period={t('pricing.forever')} />
            <PriceCard tier={t('pricing.growth')} price="$49" period={t('pricing.perMonth')} highlight />
          </div>
          <div className="card mt-10 overflow-hidden max-w-3xl mx-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-bg-light">
                  <th className="py-4 px-3 text-left text-sm font-bold">Features</th>
                  <th className="py-4 px-3 text-center text-sm font-bold">{t('pricing.starter')}</th>
                  <th className="py-4 px-3 text-center text-sm font-bold">{t('pricing.growth')}</th>
                </tr>
              </thead>
              <tbody>
                {companyRows.map((r, i) => (
                  <FeatureRow key={i} label={r.label} values={r.values} />
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
