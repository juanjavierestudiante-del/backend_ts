export default function Card({ children, className = '', hover = true }) {
  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-4 shadow-sm ${hover ? 'hover:shadow-md transition-shadow' : ''} ${className}`}>
      {children}
    </div>
  )
}
