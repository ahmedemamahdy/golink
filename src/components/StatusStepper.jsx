import { Check } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext.jsx'

export default function StatusStepper({ steps, current = 1 }) {
  const { lang } = useLanguage()
  return (
    <ol className="flex items-start gap-2 overflow-x-auto pb-2">
      {steps.map((step, idx) => {
        const num = idx + 1
        const done = num < current
        const active = num === current
        return (
          <li key={step.key || idx} className="flex-1 min-w-[110px]">
            <div className="flex items-center">
              <span
                className={`shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold border-2 ${
                  done
                    ? 'bg-primary border-primary text-white'
                    : active
                    ? 'bg-white border-primary text-primary'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
              >
                {done ? <Check size={14} /> : num}
              </span>
              {idx < steps.length - 1 && (
                <span
                  className={`flex-1 h-1 mx-1 rounded ${done ? 'bg-primary' : 'bg-gray-200'}`}
                />
              )}
            </div>
            <div className="mt-2 text-xs font-medium text-text-primary leading-tight">
              {lang === 'ar' && step.labelAr ? step.labelAr : step.label}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
