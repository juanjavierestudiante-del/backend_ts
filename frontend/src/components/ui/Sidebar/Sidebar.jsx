export default function Sidebar({ children, className = '' }) {
  return (
    <aside
      className={`flex flex-col w-64 min-h-screen bg-gray-850 border-r border-gray-700 ${className}`}
      style={{ backgroundColor: '#1a1d2e' }}
    >
      {children}
    </aside>
  )
}
