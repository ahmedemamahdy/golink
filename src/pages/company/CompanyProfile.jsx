import { Image as ImageIcon } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext.jsx'

export default function CompanyProfile() {
  const { t } = useLanguage()
  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <h1 className="h2">Company profile</h1>

      <div className="card p-5 mt-6 space-y-5">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-lg bg-primary text-white inline-flex items-center justify-center font-extrabold text-2xl">
            AS
          </div>
          <button className="btn-secondary btn-sm">
            <ImageIcon size={14} /> Upload logo
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Company name</label>
            <input className="input" defaultValue="Al-Shaya Group" />
          </div>
          <div>
            <label className="label">Industry</label>
            <select className="input" defaultValue="Retail">
              <option>Retail</option>
              <option>F&B</option>
              <option>Tech</option>
              <option>Telecom</option>
              <option>Beauty</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label">About</label>
            <textarea className="input" rows={3} defaultValue="Multinational retail group operating across the Gulf, with brands spanning fashion, beauty, F&B and lifestyle." />
          </div>
          <div>
            <label className="label">Website</label>
            <input className="input" defaultValue="https://alshaya.com" />
          </div>
          <div>
            <label className="label">Instagram</label>
            <input className="input" defaultValue="@alshaya" />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" defaultValue="brand@alshaya.com" />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" defaultValue="+965 1822 …" />
          </div>
        </div>

        <div className="flex justify-end">
          <button className="btn-primary btn-sm">{t('cta.save')}</button>
        </div>
      </div>
    </div>
  )
}
