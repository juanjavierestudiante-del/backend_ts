const SIZE_MAP = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
};

export default function Loader({
  size = "lg",
  text = "Cargando...",
  className = "",
}) {
  const sz = SIZE_MAP[size] || SIZE_MAP.lg;

  return (
    <div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
      <svg
        className={`${sz} animate-spin text-violet-600`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-20"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />

        <path
          className="opacity-100"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        />
      </svg>

      <p className="text-sm font-medium text-gray-600 animate-pulse">
        {text}
      </p>
    </div>
  );
}