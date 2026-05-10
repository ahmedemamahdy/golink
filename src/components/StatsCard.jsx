export default function StatsCard({ icon: Icon, label, value, sub, accent = 'primary' }) {
  const accents = {
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
    green: 'bg-green-100 text-green-700',
    gold: 'bg-amber-100 text-amber-700',
    blue: 'bg-blue-100 text-blue-700'
  }
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium muted">{label}</span>
        {Icon && (
          <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${accents[accent] || accents.primary}`}>
            <Icon size={16} />
          </span>
        )}
      </div>
      <div className="text-2xl md:text-3xl font-bold text-text-primary">{value}</div>
      {sub && <div className="text-xs muted mt-1">{sub}</div>}
    </div>
  )
}
