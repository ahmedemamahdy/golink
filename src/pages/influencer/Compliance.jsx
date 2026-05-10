import { Check, Upload, FileCheck2 } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'
import ComplianceBadge from '../../components/ComplianceBadge.jsx'

const REQUIREMENTS = [
  'Verified business identity (Commercial License + Civil ID)',
  'Bilingual invoice issuance (Arabic + English)',
  'VAT compliance for KSA (15%)',
  '5-year encrypted record retention',
  'Disclosure of paid promotional content',
  'GSG audit-ready document trail'
]

export default function Compliance() {
  const { t } = useLanguage()
  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <h1 className="h2">{t('compliance.title')}</h1>
      <p className="muted mt-1">Your verification, documents, and audit trail in one place.</p>

      <div className="card mt-6 p-6 flex items-center gap-6 flex-wrap">
        <ComplianceBadge size="xl" withTooltip={false} />
        <div className="flex-1 min-w-[220px]">
          <div className="text-2xl font-bold text-amber-700">{t('compliance.statusVerified')}</div>
          <p className="muted text-sm mt-1">
            {t('badge.sub')}
          </p>
          <div className="mt-3 grid sm:grid-cols-2 gap-2 text-sm">
            <div className="bg-bg-light rounded p-3">
              <div className="text-xs muted">{t('compliance.validUntil')}</div>
              <div className="font-bold">January 12, 2027</div>
            </div>
            <div className="bg-bg-light rounded p-3">
              <div className="text-xs muted">{t('compliance.renewBy')}</div>
              <div className="font-bold">December 12, 2026</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <div className="card p-5">
          <h3 className="font-bold mb-4">{t('compliance.documents')}</h3>
          <ul className="space-y-3">
            {[
              { label: t('compliance.commercialLicense'), uploaded: true, file: 'license_KW2024_001234.pdf' },
              { label: t('compliance.nationalId'), uploaded: true, file: 'civil_id.pdf' },
              { label: t('compliance.vatCertificate'), uploaded: false }
            ].map((d, i) => (
              <li key={i} className="flex items-center justify-between gap-3 p-3 bg-bg-light rounded-lg">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-9 w-9 rounded-lg inline-flex items-center justify-center ${
                      d.uploaded ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    <FileCheck2 size={18} />
                  </span>
                  <div>
                    <div className="font-semibold text-sm">{d.label}</div>
                    {d.uploaded && <div className="text-xs muted">{d.file}</div>}
                  </div>
                </div>
                {d.uploaded ? (
                  <span className="badge-green badge">{t('compliance.uploaded')}</span>
                ) : (
                  <button className="btn-primary btn-sm">
                    <Upload size={14} /> {t('compliance.upload')}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5">
          <h3 className="font-bold mb-4">{t('compliance.timeline')}</h3>
          <ol className="relative border-l rtl:border-r rtl:border-l-0 border-gray-200 ml-3 rtl:mr-3 rtl:ml-0 space-y-5">
            {[
              { label: t('compliance.docsUploaded'), date: 'Jan 12, 2026', done: true },
              { label: t('compliance.gsgReview'), date: 'Jan 14, 2026', done: true },
              { label: t('compliance.badgeAssigned'), date: 'Jan 15, 2026', done: true }
            ].map((s, i) => (
              <li key={i} className="ml-4 rtl:mr-4 rtl:ml-0">
                <span className={`absolute -left-3 rtl:-right-3 rtl:left-auto h-6 w-6 rounded-full inline-flex items-center justify-center ${
                  s.done ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  <Check size={14} />
                </span>
                <div className="text-sm font-semibold">{s.label}</div>
                <div className="text-xs muted">{s.date}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="card mt-6 p-5">
        <h3 className="font-bold mb-3">{t('compliance.requirements')}</h3>
        <ul className="grid sm:grid-cols-2 gap-2">
          {REQUIREMENTS.map((r, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <Check size={16} className="text-green-600 mt-0.5 shrink-0" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
