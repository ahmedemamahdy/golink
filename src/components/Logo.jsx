import { Link } from 'react-router-dom'

export default function Logo({ to = '/', className = '', dark = false }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-2 ${className}`}>
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-primary text-white font-extrabold text-sm">
        G
      </span>
      <span
        className={`text-xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-primary'}`}
      >
        GoLink
      </span>
    </Link>
  )
}
