export default function FilterSidebar({
  categorias = [],
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
}) {
  return (
    <div className="sticky p-6 bg-white rounded-lg shadow-lg h-fit top-24">
      <h3 className="mb-6 text-xl font-bold text-gray-800">FILTROS</h3>

      <div className="mb-8">
        <h4 className="mb-4 font-bold text-gray-700">Categoría</h4>

        <div className="space-y-2">
          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="category"
              value="Todos"
              checked={selectedCategory === "Todos"}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-4 h-4"
            />
            <span className="ml-3 text-gray-700 group-hover:text-purple-600">
              Todos
            </span>
          </label>

          {categorias.map((cat) => (
            <label
              key={cat.id_categoria}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="radio"
                name="category"
                value={cat.nombre}
                checked={selectedCategory === cat.nombre}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-4 h-4"
              />
              <span className="ml-3 text-gray-700 group-hover:text-purple-600">
                {cat.nombre}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-4 font-bold text-gray-700">Precio</h4>

        <input
          type="range"
          min="0"
          max="50"
          value={priceRange[1]}
          onChange={(e) => onPriceChange([0, parseInt(e.target.value)])}
          className="w-full accent-purple-600"
        />

        <div className="mt-2 text-sm text-gray-600">
          ${priceRange[0]} - ${priceRange[1]}
        </div>
      </div>
    </div>
  );
}