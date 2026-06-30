export default function Select({
  name,
  label,
  options = [],
  value,
  onChange,
  error,
  className = '',
}) {
  return (
    <div className={`w-full ${className}`}>
      {label ? (
        <label className="block mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      ) : null}

      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`block w-full rounded-md border border-gray-300 px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${
          error ? 'border-red-500' : ''
        }`}
      >
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>

      {error ? (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      ) : null}
    </div>
  );
}