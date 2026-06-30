export default function Input({
  label,
  error,
  placeholder,
  type = 'text',
  value,
  name,
  onChange,
  required = false,
  className = '',
  icon,
  ...rest
}) {
  return (
    <div className={`w-full ${className}`}>
      {label ? (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required ? <span className="text-red-500">*</span> : null}
        </label>
      ) : null}

      <div className={`relative`}>{icon ? <div className="absolute left-3 top-3 text-gray-400">{icon}</div> : null}
        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={type}
          aria-invalid={!!error}
          className={`block w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent ${icon ? 'pl-10' : ''} ${error ? 'border-red-500' : ''}`}
          {...rest}
        />
      </div>

      {error ? <p className="mt-1 text-sm text-red-600">{error}</p> : null}
    </div>
  )
}
