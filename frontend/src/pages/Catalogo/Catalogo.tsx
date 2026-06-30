import { useProductos } from '../../hooks/useCatalogo';
import ProductoCard from '../../components/Producto/ProductoCard';

export default function Catalogo() {
  const { data: productos, isLoading, isError } = useProductos();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-gray-200 bg-white p-10 text-center text-gray-600 shadow-sm">
          Cargando productos...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-red-200 bg-red-50 p-10 text-center text-red-700 shadow-sm">
          Error al cargar el catálogo.
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">Catálogo</p>
          <h1 className="text-4xl font-black text-gray-900">Explora todos nuestros productos</h1>
          <p className="max-w-2xl text-gray-600">
            Descubre las últimas variantes, precios y presentaciones disponibles. Navega por el catálogo y encuentra lo que necesitas.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productos?.map((producto) => (
            <ProductoCard key={producto.idProducto} producto={producto} />
          ))}
        </section>
      </div>
    </main>
  );
}
