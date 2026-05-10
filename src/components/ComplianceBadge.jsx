import { ShieldCheck } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function ComplianceBadge({ size = 'md', showLabel = false, withTooltip = true }) {
  const { t } = useLanguage()
  const sizes = {
    sm: { icon: 14, badge: 'h-5 w-5', text: 'text-xs' },
    md: { icon: 18, badge: 'h-7 w-7', text: 'text-sm' },
    lg: { icon: 28, badge: 'h-12 w-12', text: 'text-base' },
    xl: { icon: 48, badge: 'h-20 w-20', text: 'text-lg' }
  }
  const s = sizes[size] || sizes.md

  return (
    <div className="inline-flex items-center gap-2 group relative">
      <span
        className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br from-badge-gold to-amber-600 text-white shadow-sm ${s.badge}`}
        title={withTooltip ? t('badge.tooltip') : undefined}
      >
        <ShieldCheck size={s.icon} strokeWidth={2.5} />
      </span>
      {showLabel && (
        <span className={`font-semibold text-amber-700 ${s.text}`}>{t('badge.tooltip')}</span>
      )}
      {withTooltip && (
        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-text-primary px-2 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
          {t('badge.tooltip')}
        </span>
      )}
    </div>
  )
}
