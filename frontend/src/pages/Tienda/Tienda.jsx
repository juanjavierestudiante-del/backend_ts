import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "../../components/ui/Button/Button";
import Loader from "../../components/ui/Loader/Loader";

import FilterSidebar from "../../components/tienda/FilterSidebar";
import ProductGrid from "../../components/tienda/ProductGrid";

import { obtProductos, obtCategorias } from "../../services/api";

export default function Tienda() {
  const [categorias, setCategorias] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [loading, setLoading] = useState(true);

  // Estado para mostrar/ocultar filtros en móvil
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [productosData, categoriasData] = await Promise.all([
          obtProductos(),
          obtCategorias(),
        ]);

        setProducts(productosData);
        setCategorias(categoriasData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, []);

  // categories are loaded inside FilterSidebar; no local categories state needed

  const filtered = products.filter((p) => {
    const categoryMatch =
      selectedCategory === "Todos" || p.categoria.nombre === selectedCategory;

    const priceMatch = p.precio >= priceRange[0] && p.precio <= priceRange[1];

    return categoryMatch && priceMatch;
  });
  // uso de loader para mostrar mientras se cargan los productos
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-violet-50 to-pink-50">
        <Loader size="lg" text="Cargando productos..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-8">
      <div className="px-4 py-8 mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-black">TIENDA</h1>

        {/* Botón filtros móvil */}
        <Button
          onClick={() => setShowFilters(true)}
          className="fixed z-50 p-3 bottom-5 right-5"
          variant="primary"
          size="md"
        >
          <Menu size={24} />
        </Button>

        {/* Fondo oscuro móvil */}
        {showFilters && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setShowFilters(false)}
          />
        )}

        {/* Sidebar móvil */}
        <div
          className={`fixed top-0 left-0 z-50 h-full w-72 bg-white shadow-xl transition-transform duration-300 lg:hidden ${
            showFilters ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-bold">Filtros</h2>

            <Button
              onClick={() => setShowFilters(false)}
              variant="ghost"
              size="sm"
              className="p-2"
            >
              <X size={24} />
            </Button>
          </div>

          <div className="p-4 overflow-y-auto">
            <FilterSidebar
              categorias={categorias}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
            />
          </div>
        </div>

        {/* Layout Desktop */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Sidebar Desktop */}
          <div className="hidden lg:block">
            <FilterSidebar
              categorias={categorias}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
            />
          </div>

          {/* Productos */}
          <div className="lg:col-span-3">
            <ProductGrid products={filtered} />
          </div>
        </div>
      </div>
    </div>
  );
}
