const VARIANTS = {
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-red-100 text-red-800',
  info: 'bg-blue-100 text-blue-800',
  primary: 'bg-purple-100 text-purple-800',
}

export default function Badge({ children, variant = 'primary', className = '' }) {
  const cls = VARIANTS[variant] || VARIANTS.primary
  return <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${cls} ${className}`}>{children}</span>
}
